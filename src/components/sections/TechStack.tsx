'use client';

import { useEffect, useRef, useState } from 'react';
import type { IconType } from 'react-icons';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/useReducedMotion';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import TechSpheres from '@/components/three/TechSpheres';
import {
  SKILL_CATEGORIES,
  type SkillCategory,
  type Skill,
} from '@/lib/skills';

export type TechItem = Skill;
export type StackCategory = SkillCategory;
export const STACK_SECTIONS: StackCategory[] = SKILL_CATEGORIES;

const BENTO_SPAN: Record<string, string> = {
  frontend: 'md:col-span-12 lg:col-span-7',
  backend: 'md:col-span-6 lg:col-span-5',
  languages: 'md:col-span-6 lg:col-span-4',
  databases: 'md:col-span-6 lg:col-span-8',
  mobile: 'md:col-span-6 lg:col-span-5',
  integrations: 'md:col-span-6 lg:col-span-7',
  ai: 'md:col-span-6 lg:col-span-5',
  tools: 'md:col-span-12',
};

const FILTER_OPTIONS = [
  { id: 'all', label: 'All skills' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'languages', label: 'Languages' },
  { id: 'databases', label: 'Databases' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'integrations', label: 'APIs' },
  { id: 'ai', label: 'AI' },
  { id: 'tools', label: 'Tools' },
];

const TechStack = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const reduced = useReducedMotion();

  const headingWords = [
    { t: 'My' },
    { t: 'tech', serif: true },
    { t: 'stack' },
  ];

  const visibleSections =
    activeFilter === 'all'
      ? STACK_SECTIONS
      : STACK_SECTIONS.filter((section) => section.id === activeFilter);

  useGSAP(
    () => {
      if (reduced) return;
      sectionRefs.current.forEach((section, index) => {
        if (!section) return;
        const items = section.querySelectorAll('.tech-item');
        const title = titleRefs.current[index];

        if (title) {
          gsap.fromTo(
            title,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 92%',
                once: true,
              },
            },
          );
        }

        if (items.length > 0) {
          gsap.fromTo(
            items,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.04,
              duration: 0.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 92%',
                once: true,
              },
            },
          );
        }
      });
    },
    { scope: containerRef, dependencies: [activeFilter, reduced] },
  );

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [activeFilter]);

  return (
    <section
      ref={containerRef}
      id="skills"
      className="bg-ink text-light pt-10 pb-16 md:pt-16 md:pb-24 rounded-b-4xl overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="mb-6 md:mb-8">
          <AnimatedHeading
            words={headingWords}
            className="text-[clamp(2.5rem,7vw,6.5rem)] mb-4"
          />
          <ScrollWordReveal
            text="The tools behind the projects on this site. No invented percentages, only the stack I actually work in."
            offset={['start 0.95', 'end 0.7']}
            className="text-base sm:text-lg md:text-xl text-gray-soft font-sans leading-relaxed"
          />
        </div>

        <div className="relative mb-10 -mx-6 sm:-mx-8 md:-mx-12 md:mb-16 lg:-mx-16">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[110px]" />
          <TechSpheres />
        </div>

        <div
          role="group"
          aria-label="Filter technologies by category"
          className="mb-10 flex flex-wrap items-center gap-2 sm:gap-3"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(option.id)}
                className={`cursor-pointer rounded-full border px-3.5 py-2.5 font-mono text-xs tracking-wider transition-all duration-300 sm:py-2 sm:text-sm ${
                  isActive
                    ? 'border-cream bg-cream font-semibold text-ink shadow-md'
                    : 'border-white/10 bg-elevated-dark/60 text-gray-soft hover:border-accent/40 hover:text-cream'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {visibleSections.map((stack, index) => (
            <div
              key={stack.id}
              ref={(el) => {
                sectionRefs.current[index] = el;
              }}
              className={`relative overflow-hidden rounded-[1.75rem] border border-surface-border bg-surface-card p-4 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)] min-[400px]:p-5 sm:p-7 md:rounded-[2rem] md:p-8 ${
                activeFilter === 'all'
                  ? BENTO_SPAN[stack.id] ?? 'md:col-span-6'
                  : 'md:col-span-12'
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
              />
              <div className="relative mb-6 flex items-end justify-between gap-4">
                <h3
                  ref={(el) => {
                    titleRefs.current[index] = el;
                  }}
                  className="font-display text-2xl font-semibold leading-none tracking-[-0.035em] text-cream sm:text-3xl"
                >
                  {stack.title}
                </h3>
                <span className="whitespace-nowrap font-mono text-[11px] tracking-widest text-warm-light">
                  {String(stack.technologies.length).padStart(2, '0')} tools
                </span>
              </div>

              <div className="relative grid grid-cols-[repeat(auto-fill,minmax(132px,1fr))] gap-2.5">
                {stack.technologies.map((tech) => {
                  const Icon = tech.icon as IconType;
                  return (
                    <div
                      key={`${stack.id}-${tech.name}`}
                      className="tech-item group flex min-w-0 items-center gap-2.5 rounded-2xl border border-white/[0.05] bg-surface/60 p-2.5 transition-all duration-300 hover:border-accent/40 hover:bg-surface-float sm:p-3"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center">
                        <Icon
                          aria-hidden="true"
                          className="h-5 w-5 opacity-80 grayscale-[0.45] transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                          style={{ color: tech.color }}
                        />
                      </span>
                      <p className="min-w-0 break-words text-[12px] font-medium leading-tight text-cream sm:text-[13px]">
                        {tech.name}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
