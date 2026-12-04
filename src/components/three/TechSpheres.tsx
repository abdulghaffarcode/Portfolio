'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { SPHERE_LOGOS } from './sphere-logos';

const TechSpheresScene = dynamic(() => import('./TechSpheresScene'), {
  ssr: false,
  loading: () => null,
});

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

export default function TechSpheres() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canRender3D, setCanRender3D] = useState(false);
  const [inView, setInView] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const enoughRoom = window.matchMedia('(min-width: 1024px)').matches;
    setCanRender3D(!reduced && enoughRoom && supportsWebGL());
    setMounted(true);
  }, []);

  // Warm the three.js chunk and the badge textures while the visitor is still
  // reading the heading, so the constellation is painted instead of popping in
  // seconds after it reaches the viewport.
  useEffect(() => {
    let cancelled = false;

    const warm = () => {
      if (cancelled) return;
      void import('./TechSpheresScene');
      for (const logo of SPHERE_LOGOS) {
        const image = new window.Image();
        image.decoding = 'async';
        image.src = logo.badge;
      }
    };

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(warm, { timeout: 1200 })
      : window.setTimeout(warm, 200);

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback && typeof idle === 'number') {
        window.cancelIdleCallback(idle);
      }
    };
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || !canRender3D) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: '600px 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [canRender3D]);

  return (
    <div ref={containerRef} className="relative">
      <div className="relative h-[440px] w-full sm:h-[540px] lg:h-[660px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-center"
        >
          <span className="text-center font-display text-[clamp(2.4rem,9vw,7rem)] font-bold leading-[0.9] tracking-[-0.04em] text-cream/[0.12]">
            Full Stack
            <br />
            Developer
          </span>
        </div>
        {canRender3D ? (
          <div className="relative z-10 h-full">
            {inView && <TechSpheresScene active={inView} />}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 bottom-4 h-24 rounded-full bg-accent/10 blur-3xl"
            />
          </div>
        ) : (
          <div className="grid h-full grid-cols-2 content-start gap-2.5 overflow-y-auto rounded-2xl p-1 min-[420px]:grid-cols-3 lg:grid-cols-6">
            {SPHERE_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="flex min-w-0 items-center gap-2 rounded-2xl border border-white/[0.06] bg-surface-card/70 px-2.5 py-2"
              >
                <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-cream">
                  <Image
                    src={logo.badge}
                    alt=""
                    fill
                    sizes="28px"
                    className="object-contain p-0.5"
                  />
                </span>
                <span className="truncate text-[11px] font-medium text-cream">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        )}
        {!canRender3D && mounted && (
          <p className="sr-only">
            The interactive 3D technology spheres are disabled on this device to save
            resources. The same technologies are listed below.
          </p>
        )}
      </div>

      <ul className="sr-only">
        {SPHERE_LOGOS.map((logo) => (
          <li key={logo.name}>{logo.name}</li>
        ))}
      </ul>
    </div>
  );
}
