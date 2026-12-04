'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/useReducedMotion';
import AnimatedHeading from '@/components/ui/AnimateHeading';

interface FieldNote {
  id: string;
  tab: string;
  title: string;
  body: string;
  note: string;
  principles: { title: string; body: string }[];
  marker: string;
}

const PAGES: FieldNote[] = [
  {
    id: 'approach',
    tab: 'Approach',
    title: 'Start with the workflow',
    body: 'The best technical decision usually follows from a boring question: who does this task today, how often, and what do they do when something goes wrong? I map that before choosing screens or tables. It is why the shop ledger works offline and why the loom dashboard is designed for a factory network with no internet.',
    note: 'Design the data around the work, not the other way round.',
    marker: 'Map the work before the screens',
    principles: [
      {
        title: 'Watch the real shift',
        body: 'Where the record starts, who touches it next, and which step people already skip by hand.',
      },
      {
        title: 'Count the exceptions',
        body: 'A ledger with two currencies, a loom line that stops overnight, an upload that can lose signal.',
      },
      {
        title: 'Draw the seams first',
        body: 'Offline shop, factory intranet, mobile uploader. The boundary decides the schema.',
      },
    ],
  },
  {
    id: 'constraints',
    tab: 'Constraints',
    title: 'Assume something will fail',
    body: 'Uploads get interrupted. A free API spins down. A phone loses signal. I try to give those moments a defined behaviour: a retry queue, a clear error, a fallback, or a record that is safe on the device until it can be sent again.',
    note: 'A failure path is part of the feature.',
    marker: 'Every path gets an exit',
    principles: [
      {
        title: 'Interrupt the upload',
        body: 'Queue the file locally, resume on reconnect, and keep the returned id idempotent.',
      },
      {
        title: 'Kill the network',
        body: 'Cached reads, a visible stale state, and no spinner that hides a dead request.',
      },
      {
        title: 'Spend the last credit',
        body: 'Rate limits and pay-per-use APIs get a budget guard and a readable fallback screen.',
      },
    ],
  },
  {
    id: 'focus',
    tab: 'Focus',
    title: 'Finish the whole path',
    body: 'My current focus is production web systems with Next.js, TypeScript, Prisma and PostgreSQL, plus mobile work with Expo and native Kotlin. I would rather ship a smaller product that holds together end to end than a wide surface with gaps underneath.',
    note: 'Fewer promises, more working pieces.',
    marker: 'One path, end to end',
    principles: [
      {
        title: 'Web systems',
        body: 'Next.js, TypeScript, Prisma and PostgreSQL, deployed and exercised with real data.',
      },
      {
        title: 'Mobile work',
        body: 'Expo for the shared surface and native Kotlin where the platform behaviour matters.',
      },
      {
        title: 'Whole paths',
        body: 'Auth, storage, jobs and errors finished together, not four half-built modules.',
      },
    ],
  },
];

const pad = (value: number) => String(value).padStart(2, '0');

export default function FieldNotes() {
  const sectionRef = useRef<HTMLElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const animatingRef = useRef(false);
  const pendingRef = useRef<number | null>(null);
  const activeRef = useRef(0);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [scrollTurns, setScrollTurns] = useState(false);
  const reduced = useReducedMotion();
  const page = PAGES[active];

  const turnTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= PAGES.length) return;
      if (index === activeRef.current) return;

      if (reduced || !pageRef.current) {
        activeRef.current = index;
        setActive(index);
        return;
      }

      if (animatingRef.current) {
        pendingRef.current = index;
        return;
      }

      const pageElement = pageRef.current;
      animatingRef.current = true;
      gsap
        .timeline({
          onComplete: () => {
            animatingRef.current = false;
            const pending = pendingRef.current;
            pendingRef.current = null;
            if (pending !== null && pending !== activeRef.current) {
              turnTo(pending);
            }
          },
        })
        .to(pageElement, {
          rotateY: -88,
          duration: 0.34,
          ease: 'power2.in',
          transformOrigin: 'left center',
        })
        .call(() => {
          activeRef.current = index;
          setActive(index);
        })
        .to(shadeRef.current, { opacity: 0.06, duration: 0.2 }, '<')
        .to(pageElement, {
          rotateY: 0,
          duration: 0.46,
          ease: 'power3.out',
          transformOrigin: 'left center',
        })
        .to(shadeRef.current, { opacity: 0, duration: 0.3 }, '<');
    },
    [reduced],
  );

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)').matches;
    setScrollTurns(desktop && !reduced);
  }, [reduced]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.book-shell',
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.book-shell', start: 'top 88%', once: true },
          },
        );
      });

      // On a pointer device the notebook holds while three pages of scroll turn
      // through the notes, then releases into the next section.
      mm.add(
        '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => {
          const shell = shellRef.current;
          if (!shell) return;

          const trigger = ScrollTrigger.create({
            trigger: shell,
            start: 'top 16%',
            end: () => `+=${Math.round(window.innerHeight * 2.1)}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const index = Math.min(
                PAGES.length - 1,
                Math.floor(self.progress * PAGES.length * 0.999),
              );
              turnTo(index);
            },
          });

          scrollTriggerRef.current = trigger;
          const refresh = requestAnimationFrame(() => ScrollTrigger.refresh());

          return () => {
            cancelAnimationFrame(refresh);
            if (scrollTriggerRef.current === trigger) {
              scrollTriggerRef.current = null;
            }
            trigger.kill();
          };
        },
      );

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [turnTo] },
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-y border-border-dark bg-cream px-6 py-16 text-charcoal sm:px-8 md:px-12 md:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <AnimatedHeading
              words={[{ t: 'Field' }, { t: 'notes', serif: true }]}
              className="text-[clamp(2.25rem,6vw,5rem)] text-charcoal"
              accentClassName="text-accent-deep"
              showLine={false}
            />
            <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-warm sm:text-lg">
              A short working notebook. Three pages on how I approach a build.
            </p>
          </div>
          <p className="max-w-xs font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-warm-light">
            {scrollTurns ? 'Scroll to turn the page' : 'Use the tabs to turn the page'}
          </p>
        </div>

        <div
          ref={shellRef}
          className="book-shell relative mx-auto max-w-5xl [perspective:1800px]"
        >
          <div className="absolute inset-x-3 -bottom-3 h-6 rounded-b-[1.5rem] border border-border-dark bg-footer-bg/80" />
          <div className="absolute inset-x-1.5 -bottom-1.5 h-6 rounded-b-[1.5rem] border border-border-dark bg-footer-bg" />

          <div className="relative grid overflow-hidden rounded-[1.5rem] border border-border-dark bg-cream shadow-[0_40px_90px_-50px_rgba(17,16,14,0.55)] md:grid-cols-2">
            <div className="relative flex flex-col justify-between border-b border-border-dark bg-footer-bg p-7 md:border-b-0 md:border-r md:p-10">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-warm">
                  Abdul Ghaffar · Working notes
                </p>
                <p className="mt-8 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
                  Build for the
                  <br />
                  <span className="serif-accent text-accent-deep">day after</span>
                  <br />
                  launch.
                </p>
              </div>

              <div className="mt-10 space-y-4">
                <div aria-hidden="true" className="h-px w-full bg-border-dark" />
                <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-warm">
                  Full stack · Web, systems
                  <br />& mobile · Pakistan
                </p>
                <p className="max-w-[30ch] font-sans text-xs leading-relaxed text-warm">
                  {page.note}
                </p>
              </div>
            </div>

            <div className="relative min-h-[360px] bg-[#EDE7DB] md:min-h-[430px]">
              <div
                ref={pageRef}
                role="tabpanel"
                id={`note-panel-${page.id}`}
                aria-labelledby={`note-tab-${page.id}`}
                className="relative z-10 flex min-h-full flex-col bg-[#F8F4EC] p-7 shadow-[inset_10px_0_18px_-18px_rgba(17,16,14,0.45)] md:p-10"
                style={{ transformOrigin: 'left center' }}
              >
                <div
                  ref={shadeRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-l from-black/50 via-black/15 to-transparent opacity-0"
                />
                <div className="flex items-start justify-between border-b border-border pb-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-warm">
                      Page {pad(active + 1)} / {pad(PAGES.length)}
                    </p>
                    <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.24em] text-accent-deep">
                      {page.tab}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-display text-[2.75rem] font-semibold leading-none tracking-[-0.06em] text-charcoal/15"
                  >
                    {pad(active + 1)}
                  </span>
                </div>

                <div className="mt-7">
                  <h3 className="font-display text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-charcoal">
                    {page.title}
                  </h3>
                  <p className="mt-3 max-w-[46ch] font-sans text-[13.5px] leading-relaxed text-warm">
                    {page.body}
                  </p>
                </div>

                <div className="mt-7 space-y-4">
                  {page.principles.map((item, index) => (
                    <div
                      key={item.title}
                      className="border-t border-border pt-3.5"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[9px] tracking-[0.2em] text-accent-deep">
                          {pad(index + 1)}
                        </span>
                        <h4 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-charcoal">
                          {item.title}
                        </h4>
                      </div>
                      <p className="mt-1.5 pl-7 font-sans text-xs leading-relaxed text-warm">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-auto flex items-end justify-between gap-4 pt-7">
                  <div
                    role="tablist"
                    aria-label="Field notes pages"
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {PAGES.map((item, index) => (
                      <button
                        key={item.id}
                        role="tab"
                        id={`note-tab-${item.id}`}
                        aria-selected={index === active}
                        aria-controls={`note-panel-${item.id}`}
                        tabIndex={index === active ? 0 : -1}
                        ref={(element) => {
                          tabRefs.current[index] = element;
                        }}
                        onClick={() => turnTo(index)}
                        onKeyDown={(event) => {
                          if (event.key === 'ArrowRight') {
                            event.preventDefault();
                            const next = (active + 1) % PAGES.length;
                            turnTo(next);
                            tabRefs.current[next]?.focus();
                          }
                          if (event.key === 'ArrowLeft') {
                            event.preventDefault();
                            const previous =
                              (active - 1 + PAGES.length) % PAGES.length;
                            turnTo(previous);
                            tabRefs.current[previous]?.focus();
                          }
                        }}
                        className={`inline-flex h-8 min-w-8 items-center justify-center rounded-full border px-2 font-mono text-[9px] tracking-[0.16em] transition-colors ${
                          index === active
                            ? 'border-ink bg-ink text-cream'
                            : 'border-border text-warm hover:border-ink/40 hover:text-ink'
                        }`}
                      >
                        {pad(index + 1)}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => turnTo((active + 1) % PAGES.length)}
                    aria-label="Turn to the next note"
                    className="group inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent-deep text-accent-deep transition-colors duration-300 hover:bg-accent-deep hover:text-cream"
                  >
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-10 -translate-x-1/2 bg-gradient-to-r from-black/[0.07] via-transparent to-black/[0.07] md:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
