'use client';

import React, { useState, useEffect, useRef } from 'react';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import AnimatedButton from '@/components/ui/AnimatedButton';
import { gsap, useGSAP } from '@/lib/gsap';
import { EASE } from '@/lib/motion';
import { site } from '@/lib/site';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { contactSchema, flattenFieldErrors } from '@/lib/contact-schema';

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

const EMPTY_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const [formData, setFormData] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [copiedToast, setCopiedToast] = useState(false);

  useEffect(() => {
    if (!submitStatus) return;
    const timer = setTimeout(() => setSubmitStatus(null), 7000);
    return () => clearTimeout(timer);
  }, [submitStatus]);

  useEffect(() => {
    if (!copiedToast) return;
    const timer = setTimeout(() => setCopiedToast(false), 2000);
    return () => clearTimeout(timer);
  }, [copiedToast]);

  useGSAP(
    () => {
      if (reduced) return;
      const card = cardRef.current;
      const cta = ctaRef.current;

      if (card) {
        gsap.fromTo(
          card,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: EASE.outCubic,
            scrollTrigger: { trigger: card, start: 'top 90%', once: true },
          },
        );
      }
      if (cta) {
        gsap.fromTo(
          cta,
          { x: 48, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: EASE.outCubic,
            scrollTrigger: { trigger: cta, start: 'top 94%', once: true },
          },
        );
      }
    },
    { scope: sectionRef, dependencies: [reduced] },
  );

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    if (errors[name] || errors.server || errors.form) {
      setErrors((previous) => ({ ...previous, [name]: '', server: '', form: '' }));
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const parsed = contactSchema.safeParse(formData);
    if (!parsed.success) {
      setErrors(flattenFieldErrors(parsed.error));
      setSubmitStatus(null);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setSubmitStatus(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...parsed.data, website: formData.website }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      const data = (await response.json().catch(() => null)) as
        | {
            success?: boolean;
            message?: string;
            error?: string;
            fieldErrors?: Record<string, string>;
          }
        | null;

      if (response.ok && data?.success) {
        setSubmitStatus('success');
        setSuccessMessage(
          data.message || 'Your message is saved. I will get back to you soon.',
        );
        setFormData(EMPTY_FORM);
      } else {
        setSubmitStatus('error');
        setErrors({
          ...(data?.fieldErrors || {}),
          server:
            data?.error ||
            'The message could not be saved. Please try again or use WhatsApp.',
        });
      }
    } catch {
      clearTimeout(timeoutId);
      setSubmitStatus('error');
      setErrors({
        server: 'The request did not reach the server. Please try again or use WhatsApp.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field: string) =>
    `w-full px-4 py-3 text-sm sm:text-base border rounded-xl bg-surface text-cream placeholder:text-gray-soft focus:outline-none transition-all duration-300 border-white/[0.08] focus:border-accent focus:ring-1 focus:ring-accent/30 ${
      errors[field] ? 'border-red-500 focus:border-red-500' : ''
    }`;

  const isDisabled = isSubmitting;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden bg-ink px-6 pb-16 pt-12 text-light sm:px-8 md:pb-24 md:pt-14 lg:px-16"
    >
      <div ref={containerRef} className="mx-auto w-full max-w-7xl">
        <div
          ref={cardRef}
          className="rounded-3xl border border-elevated-dark bg-surface p-5 text-light min-[400px]:p-7 sm:p-12 md:p-16 lg:p-20"
        >
          <AnimatedHeading
            words={[{ t: "Let's" }, { t: 'talk', serif: true }]}
            className="text-[clamp(2.5rem,7vw,6.5rem)] mb-6 text-light"
          />
          <div className="mb-12 max-w-2xl">
            <ScrollWordReveal
              text="Tell me what you are building, what is getting in the way, or what role you are hiring for. Messages are stored in the site's own database and I read them directly."
              offset={['start 0.95', 'end 0.7']}
              className="text-base sm:text-lg text-gray-soft font-sans leading-relaxed"
            />
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto max-w-2xl space-y-5 rounded-2xl border border-white/[0.04] bg-surface-mid p-4 min-[400px]:p-5 sm:space-y-6 sm:p-8"
            noValidate
          >
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Leave this field empty</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-medium text-sm sm:text-base text-muted">
                Name <span className="text-red-400">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={inputClass('name')}
                disabled={isDisabled}
              />
              {errors.name && (
                <p id="name-error" className="text-xs text-red-400 sm:text-sm" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-medium text-sm sm:text-base text-muted">
                Email <span className="text-red-400">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={inputClass('email')}
                disabled={isDisabled}
              />
              {errors.email && (
                <p id="email-error" className="text-xs text-red-400 sm:text-sm" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="subject"
                className="font-medium text-sm sm:text-base text-muted"
              >
                Subject <span className="text-red-400">*</span>
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project, role or question"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
                className={inputClass('subject')}
                disabled={isDisabled}
              />
              {errors.subject && (
                <p id="subject-error" className="text-xs text-red-400 sm:text-sm" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="font-medium text-sm sm:text-base text-muted"
              >
                Message <span className="text-red-400">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about the project, timeline, or role..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`${inputClass('message')} resize-none`}
                disabled={isDisabled}
              />
              {errors.message && (
                <p id="message-error" className="text-xs text-red-400 sm:text-sm" role="alert">
                  {errors.message}
                </p>
              )}
              <p className="text-xs text-gray-soft">
                {formData.message.trim().length} / 4000 characters
              </p>
            </div>

            <div role="status" aria-live="polite">
              {errors.server && (
                <div className="mb-4 rounded-xl border border-red-600/40 bg-red-900/20 p-4">
                  <p className="text-sm text-red-300">{errors.server}</p>
                  <a
                    href={site.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block font-mono text-[11px] uppercase tracking-widest text-cream underline underline-offset-4"
                  >
                    Message on WhatsApp instead
                  </a>
                </div>
              )}

              {submitStatus === 'success' && (
                <div className="mb-4 rounded-xl border border-green-600/40 bg-green-900/20 p-4">
                  <p className="text-sm text-green-300">{successMessage}</p>
                </div>
              )}

              {submitStatus === 'error' && errors.server && (
                <span className="sr-only">Submission failed</span>
              )}
            </div>

            <div className="flex w-full justify-center md:justify-start">
              <AnimatedButton
                type="submit"
                disabled={isDisabled}
                topText={isDisabled ? 'SENDING...' : 'SEND MESSAGE'}
                bottomText={isDisabled ? 'ONE MOMENT' : 'SEND →'}
                variant="primary"
                className={isDisabled ? 'cursor-not-allowed opacity-50' : ''}
              />
            </div>
          </form>

          <div className="mt-16 flex w-full flex-col items-center justify-center border-t border-elevated-dark pt-12 text-center">
            <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center text-center">
              <p className="mb-3 text-center font-mono text-xs uppercase tracking-widest text-warm-light">
                Or message me directly
              </p>

              <div ref={ctaRef} className="inline-block">
                <button
                  type="button"
                  aria-label={`Copy ${site.whatsapp.display} to clipboard`}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(site.whatsapp.display);
                      setCopiedToast(true);
                    } catch {
                      window.location.href = site.whatsapp.href;
                    }
                  }}
                  className="group relative inline-flex max-w-full cursor-pointer items-center justify-center py-2 text-center font-display font-semibold leading-tight tracking-[-0.03em] text-light transition-colors duration-300 hover:text-accent"
                  style={{ fontSize: 'clamp(0.9rem, 5vw, 3rem)' }}
                >
                  <span className="break-words normal-case">{site.whatsapp.display}</span>
                  <span className="absolute bottom-0 left-0 block h-[2px] w-full origin-center scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />
                </button>
              </div>

              <span className="mt-2 block text-center font-mono text-[11px] uppercase tracking-widest text-warm-light">
                Click to copy
              </span>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-11 items-center py-2 font-mono text-[11px] uppercase tracking-widest text-warm-light underline underline-offset-4 transition-colors hover:text-accent"
              >
                Open WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-8 right-8 z-[9998] rounded-full bg-accent px-5 py-3 font-mono text-xs uppercase tracking-[0.1em] text-ink transition-all duration-300 ${
          copiedToast ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        ✓ Copied to clipboard
      </div>
    </section>
  );
};

export default Contact;
