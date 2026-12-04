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

type IntroMode = 'pending' | 'intro' | 'none';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<IntroMode>('pending');
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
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

    // Always play the curtain intro on (re)load.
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
