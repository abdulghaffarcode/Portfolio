'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { site } from '@/lib/site';

interface TheatreCurtainProps {
  onReveal: () => void;
  onComplete: () => void;
}

const SEEN_KEY = 'intro-seen-at';

export default function TheatreCurtain({ onReveal, onComplete }: TheatreCurtainProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const valanceRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const centreRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);
  const [closing, setClosing] = useState(false);

  const reveal = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      localStorage.setItem(SEEN_KEY, String(Date.now()));
    } catch {
      /* localStorage can be unavailable in private mode */
    }
    document.documentElement.classList.remove('pl');
    document.body.classList.remove('preloader-active');
    document.body.classList.remove('intro-active');
    window.__preloaderDone = true;
    onReveal();
    setClosing(true);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      window.dispatchEvent(new CustomEvent('preloaderComplete'));
      window.setTimeout(onComplete, 0);
    } else {
      // Wait until the curtain has fully closed before kicking off the
      // page animations, so nothing re-animates or flickers mid-transition.
      window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent('preloaderComplete'));
        onComplete();
      }, 450);
    }
  }, [onComplete, onReveal]);

  const play = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;

    const tl = gsap.timeline({
      defaults: { ease: 'power4.inOut' },
      onComplete: reveal,
    });
    timelineRef.current = tl;

    tl.to(centreRef.current, { opacity: 0, y: -26, duration: 0.45, ease: 'power2.in' }, 0)
      .to(valanceRef.current, { yPercent: -130, duration: 0.9, ease: 'power3.inOut' }, 0.1)
      .to(
        leftRef.current,
        { xPercent: -101, skewX: 2.5, duration: 1.35, ease: 'expo.inOut' },
        0.22,
      )
      .to(
        rightRef.current,
        { xPercent: 101, skewX: -2.5, duration: 1.35, ease: 'expo.inOut' },
        0.22,
      )
      .to(root, { backgroundColor: 'rgba(11, 10, 9, 0)', duration: 0.6 }, 1.1);
  }, [reveal]);

  const skip = useCallback(() => {
    timelineRef.current?.kill();
    timelineRef.current = null;
    if (leftRef.current) gsap.set(leftRef.current, { xPercent: -101 });
    if (rightRef.current) gsap.set(rightRef.current, { xPercent: 101 });
    if (valanceRef.current) gsap.set(valanceRef.current, { yPercent: -130 });
    if (centreRef.current) gsap.set(centreRef.current, { opacity: 0 });
    reveal();
  }, [reveal]);

  useEffect(() => {
    document.body.classList.add('preloader-active', 'intro-active');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      reveal();
      return;
    }

    skipRef.current?.focus({ preventScroll: true });
    const timer = window.setTimeout(play, 1250);
    // Video, tab throttling or a paused animation frame must never trap a visitor.
    const safety = window.setTimeout(skip, 5200);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter') {
        event.preventDefault();
        skip();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(safety);
      timelineRef.current?.kill();
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('intro-active');
    };
  }, [play, reveal, skip]);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome intro"
      className={`theatre-intro fixed inset-0 z-[9999] overflow-hidden bg-[#0B0A09] ${
        closing ? 'pointer-events-none' : ''
      }`}
    >
      <div aria-hidden="true" className="theatre-stage absolute inset-0">
        <div className="theatre-halo" />
      </div>

      <div
        ref={centreRef}
        className="relative z-30 flex h-full w-full flex-col items-center justify-center px-6 text-center"
      >
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.42em] text-[#C9A36B] sm:text-xs">
          Full Stack Developer
        </p>
        <h1 className="font-display text-[clamp(3rem,12vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-[#F3EEE5]">
          Abdul{' '}
          <span className="serif-accent block text-[#FF4D2E] sm:inline">Ghaffar</span>
        </h1>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-[#C9C1B4] sm:text-base">
          Practical software, carefully built.
        </p>
        <button
          type="button"
          onClick={skip}
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#C9A36B]/50 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[#F3EEE5] transition-colors hover:border-[#FF4D2E] hover:text-[#FF4D2E]"
        >
          Enter the site
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <button
        ref={skipRef}
        type="button"
        onClick={skip}
        className="absolute right-5 top-5 z-40 rounded-full border border-white/15 bg-black/30 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D8CFC0] backdrop-blur-sm transition-colors hover:border-[#FF4D2E] hover:text-[#FF4D2E] sm:right-8 sm:top-8"
      >
        Skip intro
      </button>

      <div
        ref={leftRef}
        aria-hidden="true"
        className="theatre-panel theatre-panel-left absolute bottom-0 left-0 top-0 z-20 w-1/2"
      />
      <div
        ref={rightRef}
        aria-hidden="true"
        className="theatre-panel theatre-panel-right absolute bottom-0 right-0 top-0 z-20 w-1/2"
      />
      <div ref={valanceRef} aria-hidden="true" className="theatre-valance absolute inset-x-0 top-0 z-30" />
      <div aria-hidden="true" className="theatre-vignette absolute inset-0 z-30" />
      <span className="sr-only">
        Decorative velvet curtain opening. Press Escape or select Skip intro to enter{' '}
        {site.name}&apos;s portfolio immediately.
      </span>
    </div>
  );
}
