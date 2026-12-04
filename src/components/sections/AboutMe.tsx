'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import { site } from '@/lib/site';

const PRINCIPLES = [
  {
    index: '01',
    title: 'Understand the real workflow',
    body: 'A shop ledger, a factory floor and a school office do not share the same rules. I start with how the work actually happens, then design the data and screens around it.',
  },
  {
    index: '02',
    title: 'Build the whole path',
    body: 'Interface, API, database, validation and deployment belong to the same product. I work across that path so the hand-offs do not become the weak point.',
  },
  {
    index: '03',
    title: 'Keep it maintainable',
    body: 'Typed schemas, small components and predictable server boundaries. The next change should be easier to make, not harder.',
  },
];

const FACTS = [
  { label: 'Focus', value: 'Full stack web, dashboards & mobile' },
  { label: 'Core stack', value: 'Next.js · React · Node · Prisma · PostgreSQL' },
  { label: 'Based in', value: 'Pakistan' },
];

const AboutMe = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const identityRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  const headingWords = [
    { t: 'Behind' },
    { t: 'the' },
    { t: 'code', serif: true },
  ];

  const aboutText = [
    'I am Abdul Ghaffar, a Full Stack Developer from Pakistan. I build practical software: web applications, management systems, dashboards, automation tools and mobile apps. Most of my work starts with a real operational problem rather than a blank canvas.',
    'That has meant a mobile ledger for a shop that needs its daily sales and credit records to work offline, a monitoring dashboard that receives live telemetry from looms on a factory network, a multi-campus school system split across a Next.js front end and an Express API, and a booking platform with map discovery and real-time status.',
    'I care about the parts that are easy to skip: validating input on the server, keeping schemas typed, handling a failed upload, and making sure a page still works on a small screen. I am comfortable owning a feature from the database schema through to the deployed interface.',
  ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.engineer-panel',
          { x: -48, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.engineer-panel', start: 'top 86%' },
          },
        );

        const rows = gsap.utils.toArray<HTMLElement>('.principle-row');
        rows.forEach((row, index) => {
          gsap.fromTo(
            row,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              delay: index * 0.06,
              ease: 'power3.out',
              scrollTrigger: { trigger: row, start: 'top 92%', once: true },
            },
          );
        });

        gsap.fromTo(
          '.engineer-word',
          { yPercent: 118 },
          {
            yPercent: 0,
            duration: 1,
            stagger: 0.09,
            ease: 'power4.out',
            scrollTrigger: { trigger: identityRef.current, start: 'top 88%', once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <div className="bg-cream">
      <section
        ref={sectionRef}
        id="about"
        className="min-h-screen bg-ink text-light pt-24 pb-20 md:pt-32 md:pb-28 rounded-t-4xl overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
          <div className="mb-10 md:mb-20">
            <AnimatedHeading
              words={headingWords}
              className="text-[clamp(2.5rem,7vw,6.5rem)] mb-4"
            />
            <ScrollWordReveal
              text="A developer who would rather solve a real operational problem than ship another demo."
              offset={['start 0.95', 'end 0.7']}
              className="text-base sm:text-lg md:text-xl text-gray-soft font-sans leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-12 gap-6 md:gap-10 pb-16 md:pb-24 items-center">
            <div className="col-span-12 md:col-span-5">
              <div
                ref={identityRef}
                className="engineer-panel relative overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(120%_100%_at_0%_0%,#26231F_0%,#161412_58%,#100F0D_100%)] p-7 sm:p-9 md:p-10 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] aspect-[4/5] flex flex-col justify-between"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.09]"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #F3EEE5 1px, transparent 1px), linear-gradient(to bottom, #F3EEE5 1px, transparent 1px)',
                    backgroundSize: '44px 44px',
                  }}
                />
                <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-warm-light">
                  <span>{site.handle}</span>
                  <span className="text-accent">PK</span>
                </div>

                <div className="relative mt-6 flex justify-center">
                  <img
                    src="/images/abdul-ghaffar.jpg"
                    alt="Abdul Ghaffar"
                    loading="lazy"
                    className="h-24 w-24 rounded-2xl border border-white/15 object-cover shadow-[0_16px_40px_-16px_rgba(0,0,0,0.8)] sm:h-28 sm:w-28"
                  />
                </div>

                <div className="relative">
                  <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                    Full Stack Developer
                  </p>
                  <p className="font-display text-[clamp(2.6rem,7vw,4.6rem)] font-semibold leading-[0.86] tracking-[-0.055em] text-cream">
                    <span className="block overflow-hidden">
                      <span className="engineer-word block">I&apos;M AN</span>
                    </span>
                    <span className="block overflow-hidden">
                      <span className="engineer-word serif-accent block text-accent">
                        engineer
                      </span>
                    </span>
                  </p>
                  <div aria-hidden="true" className="mt-6 h-px w-full bg-white/15" />
                  <p className="mt-4 max-w-[26ch] text-sm leading-relaxed text-warm-light">
                    I turn a messy workflow into software people can rely on.
                  </p>
                </div>

                <dl className="relative space-y-2.5 border-t border-white/10 pt-5">
                  {FACTS.map((fact) => (
                    <div key={fact.label} className="flex items-baseline justify-between gap-4">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-soft">
                        {fact.label}
                      </dt>
                      <dd className="text-right text-[11px] leading-snug text-light sm:text-xs">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="col-span-12 md:col-span-7 md:col-start-6 flex flex-col justify-center space-y-6">
              {aboutText.map((paragraph, index) => (
                <ScrollWordReveal
                  key={index}
                  text={paragraph}
                  offset={['start 0.92', 'end 0.65']}
                  className="text-base sm:text-lg md:text-lg leading-relaxed font-sans"
                />
              ))}
            </div>
          </div>

          <div ref={tableRef} className="pt-12 md:pt-16 border-t border-white/10">
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="font-display text-[clamp(1.9rem,4.5vw,3.4rem)] font-semibold tracking-[-0.04em] leading-none text-light">
                How I <span className="serif-accent text-accent">work</span>
              </h3>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-warm-light">
                Three rules I keep coming back to
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {PRINCIPLES.map((principle) => (
                <article
                  key={principle.index}
                  className="principle-row rounded-[1.5rem] border border-white/[0.07] bg-surface-card/80 p-6 md:p-7"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
                    {principle.index}
                  </span>
                  <h4 className="mt-5 font-display text-xl font-semibold leading-tight tracking-[-0.03em] text-cream md:text-2xl">
                    {principle.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-gray-soft">{principle.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutMe;
