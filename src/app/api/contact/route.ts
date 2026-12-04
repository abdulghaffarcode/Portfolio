import { NextResponse } from 'next/server';
import { createHash } from 'node:crypto';
import {
  contactSchema,
  flattenFieldErrors,
  isDisposableEmail,
} from '@/lib/contact-schema';
import { getPrisma, isDatabaseConfigured } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_BODY_BYTES = 24_000;

interface RateEntry {
  count: number;
  resetAt: number;
}

const memoryLimits = new Map<string, RateEntry>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown';
  return request.headers.get('x-real-ip') || 'unknown';
}

function hashIp(ip: string): string {
  const salt = process.env.CONTACT_IP_SALT || 'abdulghaffar-portfolio';
  return createHash('sha256').update(`${salt}:${ip}`).digest('hex');
}

function hitMemoryLimit(key: string): boolean {
  const now = Date.now();
  if (memoryLimits.size > 800) {
    for (const [entryKey, entry] of memoryLimits) {
      if (now > entry.resetAt) memoryLimits.delete(entryKey);
    }
  }
  const current = memoryLimits.get(key);
  if (!current || now > current.resetAt) {
    memoryLimits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (current.count >= MAX_PER_WINDOW) return true;
  current.count += 1;
  return false;
}

async function hitDatabaseLimit(ipHash: string): Promise<boolean> {
  try {
    const since = new Date(Date.now() - WINDOW_MS);
    const recent = await getPrisma().contactMessage.count({
      where: { ipHash, createdAt: { gte: since } },
    });
    return recent >= MAX_PER_WINDOW;
  } catch (error) {
    console.error('Contact rate-limit lookup failed:', error);
    return false;
  }
}

function cleanHeader(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

async function notifyByEmail(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_EMAIL?.trim();
  if (!apiKey || !recipient) return;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [recipient],
        reply_to: cleanHeader(input.email),
        subject: `Portfolio: ${cleanHeader(input.subject).slice(0, 120)}`,
        html: `<p><strong>Name:</strong> ${escapeHtml(input.name)}</p>
<p><strong>Email:</strong> ${escapeHtml(input.email)}</p>
<p><strong>Subject:</strong> ${escapeHtml(input.subject)}</p>
<p><strong>Message:</strong></p>
<p>${escapeHtml(input.message).replace(/\n/g, '<br>')}</p>`,
      }),
    });
    if (!response.ok) {
      console.error('Resend notification failed with status', response.status);
    }
  } catch (error) {
    // The message is already stored; email delivery is best-effort.
    console.error('Resend notification failed:', error);
  }
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { success: false, error: 'That message is too large to submit.' },
      { status: 413 },
    );
  }

  const ip = getClientIp(request);
  const ipHash = hashIp(ip);

  if (hitMemoryLimit(ipHash)) {
    return NextResponse.json(
      { success: false, error: 'Too many messages. Please try again in a few minutes.' },
      { status: 429, headers: { 'Retry-After': '900' } },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: 'The request body was not valid JSON.' },
      { status: 400 },
    );
  }

  if (typeof raw !== 'object' || raw === null) {
    return NextResponse.json(
      { success: false, error: 'The request body was not valid.' },
      { status: 400 },
    );
  }

  const body = raw as Record<string, unknown>;

  // Simple honeypot. A bot that fills it gets a refusal, never a stored row.
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json(
      { success: false, error: 'The message could not be accepted.' },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse({
    name: body.name,
    email: body.email,
    subject: body.subject,
    message: body.message,
  });

  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: 'Please check the highlighted fields.',
        fieldErrors: flattenFieldErrors(parsed.error),
      },
      { status: 422 },
    );
  }

  const input = parsed.data;

  if (isDisposableEmail(input.email)) {
    return NextResponse.json(
      {
        success: false,
        error: 'Please use a permanent email address so I can reply.',
        fieldErrors: { email: 'Disposable email addresses are not accepted.' },
      },
      { status: 422 },
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        success: false,
        error:
          'The contact form is not connected to a database yet. Please message me on WhatsApp.',
      },
      { status: 503 },
    );
  }

  if (await hitDatabaseLimit(ipHash)) {
    return NextResponse.json(
      { success: false, error: 'Too many messages. Please try again later.' },
      { status: 429, headers: { 'Retry-After': '900' } },
    );
  }

  try {
    await getPrisma().contactMessage.create({
      data: {
        name: input.name,
        email: input.email,
        subject: input.subject,
        message: input.message,
        ipHash,
        userAgent: request.headers.get('user-agent')?.slice(0, 300) ?? null,
      },
    });
  } catch (error) {
    console.error('Contact message could not be stored:', error);
    return NextResponse.json(
      {
        success: false,
        error:
          'The message could not be saved right now. Please try again in a moment or use WhatsApp.',
      },
      { status: 500 },
    );
  }

  await notifyByEmail(input);

  return NextResponse.json({
    success: true,
    message: 'Your message is saved. I will get back to you soon.',
  });
}

export function GET() {
  return NextResponse.json(
    { success: false, error: 'Method not allowed.' },
    { status: 405, headers: { Allow: 'POST' } },
  );
}
