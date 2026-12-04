'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import {
  SiFacebook,
  SiGithub,
  SiInstagram,
  SiLinkedin,
  SiTiktok,
  SiWhatsapp,
} from 'react-icons/si';
import type { IconType } from 'react-icons';
import { gsap, useGSAP } from '@/lib/gsap';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import { site, socials, type SocialKey } from '@/lib/site';

const ICONS: Record<SocialKey, IconType> = {
  whatsapp: SiWhatsapp,
  linkedin: SiLinkedin,
  instagram: SiInstagram,
  facebook: SiFacebook,
  tiktok: SiTiktok,
  github: SiGithub,
};

const BRAND_COLORS: Record<SocialKey, string> = {
  whatsapp: '#25D366',
  linkedin: '#0A66C2',
  instagram: '#E4405F',
  facebook: '#1877F2',
  tiktok: '#F3EEE5',
  github: '#F3EEE5',
};

const ORDER: SocialKey[] = [
  'whatsapp',
  'linkedin',
  'instagram',
  'github',
  'facebook',
  'tiktok',
];

const Connect = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.connect-card',
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.07,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.connect-grid', start: 'top 88%', once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(site.whatsapp.display);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = site.whatsapp.href;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="connect"
      className="relative overflow-hidden bg-surface-base px-6 pb-16 pt-20 text-light sm:px-8 md:px-12 md:pb-24 md:pt-28 lg:px-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-accent/[0.08] blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:mb-16">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-gray-soft">
            <span>Find me online</span>
            <span className="flex items-center gap-2 text-light/80">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Open to projects
            </span>
          </div>

          <AnimatedHeading
            words={[{ t: 'Connect' }, { t: 'with', serif: true }, { t: 'me' }]}
            className="text-[clamp(2.75rem,8vw,6.5rem)]"
          />
          <ScrollWordReveal
            text="Every account below is real and active. WhatsApp is the fastest way to reach me; the rest are one click away."
            offset={['start 0.95', 'end 0.7']}
            className="max-w-2xl font-sans text-base leading-relaxed text-gray-soft sm:text-lg"
          />
        </div>

        <div className="mb-6 grid gap-4 md:mb-8 md:grid-cols-12">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-accent/25 bg-accent/[0.07] p-6 md:col-span-7 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">
                  Direct line
                </p>
                <p className="mt-3 font-display text-[clamp(1.6rem,4vw,2.6rem)] font-semibold leading-none tracking-[-0.04em] text-cream">
                  {site.whatsapp.display}
                </p>
                <p className="mt-2 font-mono text-xs text-warm-light">WhatsApp · Pakistan</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={site.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Abdul Ghaffar on WhatsApp"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-on-accent transition-colors hover:bg-accent-muted"
                >
                  <SiWhatsapp aria-hidden="true" className="h-3.5 w-3.5" />
                  Chat now
                </a>
                <button
                  type="button"
                  onClick={copyNumber}
                  aria-label="Copy WhatsApp number"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-light transition-colors hover:border-accent hover:text-accent"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[1.75rem] border border-white/10 bg-surface-card p-6 md:col-span-5 md:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-warm-light">
              Prefer a longer message?
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-soft">
              Use the contact form for project details, timelines or anything that needs
              more than a quick message.
            </p>
            <Link
              href="/#contact"
              className="mt-5 inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent transition-colors hover:text-cream"
            >
              Go to contact form
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="connect-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ORDER.map((key) => {
            const social = socials[key];
            const Icon = ICONS[key];
            const color = BRAND_COLORS[key];
            return (
              <a
                key={key}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${social.label} profile (${social.handle}) in a new tab`}
                className="connect-card group relative flex min-h-[132px] flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/10 bg-surface-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-surface-float focus-visible:-translate-y-1"
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30"
                  style={{ backgroundColor: color }}
                />
                <div className="relative flex items-start justify-between">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-black/25 transition-colors duration-300"
                    style={{ color }}
                  >
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-warm-light transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cream"
                  >
                    ↗
                  </span>
                </div>
                <div className="relative mt-6">
                  <p className="font-display text-lg font-semibold tracking-[-0.02em] text-cream">
                    {social.label}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-gray-soft">
                    {social.handle}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[2px] w-0 bg-accent transition-all duration-500 group-hover:w-full"
                />
              </a>
            );
          })}
        </div>

        <p className="mt-8 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-warm-light sm:text-left">
          All profiles open in a new tab · {socials.github.handle}
        </p>
      </div>
    </section>
  );
};

export default Connect;
