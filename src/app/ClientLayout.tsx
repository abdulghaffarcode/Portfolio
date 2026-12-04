'use client';

import { useCallback, useEffect, useState } from 'react';
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import TheatreCurtain from '@/components/shared/TheatreCurtain';
import CustomCursor from '@/components/shared/CustomCursor';
import Providers from './providers';

declare global {
  interface Window {
    __preloaderDone?: boolean;
  }
}

const INTRO_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const SEEN_KEY = 'intro-seen-at';

type IntroMode = 'pending' | 'intro' | 'none';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<IntroMode>('pending');
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = prefersReduced;

    try {
      const at = Number(localStorage.getItem(SEEN_KEY) || 0);
      if (at && Date.now() - at < INTRO_TTL_MS) seen = true;
    } catch {
      /* private mode */
    }

    if (seen) {
      document.documentElement.classList.remove('pl');
      window.__preloaderDone = true;
      document.body.classList.remove('preloader-active');
      setMode('none');
      setShowCursor(true);
      requestAnimationFrame(() => {
        window.dispatchEvent(new CustomEvent('preloaderComplete'));
      });
      return;
    }

    // The curtain is fixed above the page; remove the paint blocker in the same
    // commit so there is no unstyled flash.
    document.documentElement.classList.remove('pl');
    setMode('intro');
  }, []);

  const handleReveal = useCallback(() => {
    setShowCursor(true);
  }, []);

  const handleComplete = useCallback(() => {
    setMode('none');
  }, []);

  return (
    <>
      <div className="film-grain pointer-events-none" aria-hidden="true" />
      {showCursor && <CustomCursor />}

      {mode === 'intro' && (
        <TheatreCurtain onReveal={handleReveal} onComplete={handleComplete} />
      )}

      <SmoothScrollProvider>
        <Providers>{children}</Providers>
      </SmoothScrollProvider>
    </>
  );
}
