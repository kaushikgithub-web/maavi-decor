'use client';

import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { useScrollLock } from '@/components/providers/SmoothScrollProvider';
import { markRevealed } from '@/lib/reveal';
import logoMark from '@/app/assets/hero/logo/logo.png';

/** lottie-web + the animation JSON, split out of the first load. */
const LottieLogo = dynamic(() => import('./LottieLogo'), { ssr: false });

/**
 * Floor — long enough for the mark to finish drawing at 2.2× (~2.3s) plus the
 * chunk-load head start. Below this the logo gets cut off mid-stroke, which
 * reads as a bug rather than a brand moment.
 */
const MIN_MS = 2600;
/** Ceiling — a slow connection must never trap anyone here. */
const MAX_MS = 5200;
/**
 * Set true before launch to run the full ceremony once per browser session and
 * a 500ms version on every visit after. Left false so the sequence can be
 * reviewed on every reload.
 */
const ONCE_PER_SESSION = false;
const SESSION_KEY = 'maavi:seen-preloader';

/**
 * The threshold.
 *
 * Order: the static wordmark is server-rendered, so the brand is on screen at
 * first paint with no JavaScript. The animated mark hydrates over it and
 * cross-fades in. The panel then lifts as one plane, edged with a single
 * hairline so the movement reads against the hero behind it.
 *
 * It lifts when the page has finished loading OR the ceiling is reached,
 * whichever comes first — never on the 5s animation's own schedule. Making
 * someone wait for a logo to finish drawing is vanity, not craft.
 */
export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [lottieReady, setLottieReady] = useState(false);
  const [done, setDone] = useState(false);

  const handleLottieReady = useCallback(() => setLottieReady(true), []);

  // Nothing scrolls behind a covered screen. Reference-counted centrally so an
  // overlay opening mid-preload cannot leave the page frozen.
  useScrollLock(!done);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const started = performance.now();
    let exited = false;

    const returning = ONCE_PER_SESSION && sessionStorage.getItem(SESSION_KEY) === '1';
    const floor = returning ? 500 : MIN_MS;
    if (ONCE_PER_SESSION) sessionStorage.setItem(SESSION_KEY, '1');

    // Creeps to 92% on its own, then completes when the page actually is.
    if (!reduce && barRef.current) {
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 0.92, duration: floor / 1000, ease: 'power1.out' }
      );
    }

    const exit = () => {
      if (exited) return;
      exited = true;

      // Hand off first: the hero's entry plays underneath while the panel
      // lifts, so the two read as one continuous move rather than a handover.
      markRevealed();

      if (reduce) {
        gsap.to(root, { autoAlpha: 0, duration: 0.3, onComplete: () => setDone(true) });
        return;
      }

      gsap
        .timeline({ onComplete: () => setDone(true) })
        .to(barRef.current, { scaleX: 1, duration: 0.34, ease: 'power2.out' }, 0)
        .to(contentRef.current, { autoAlpha: 0, duration: 0.5, ease: 'power2.inOut' }, 0.16)
        .to(root, { yPercent: -100, duration: 1.15, ease: 'expo.inOut' }, 0.42);
    };

    const schedule = () => {
      const elapsed = performance.now() - started;
      window.setTimeout(exit, Math.max(0, floor - elapsed));
    };

    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });

    const ceiling = window.setTimeout(exit, MAX_MS);

    return () => {
      window.removeEventListener('load', schedule);
      window.clearTimeout(ceiling);
      gsap.killTweensOf([root, contentRef.current, barRef.current]);
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Maavi Decor"
      className="grain fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink will-change-transform"
    >
      {/* the lifting edge — without it the panel moves invisibly against the hero */}
      <span aria-hidden className="hairline absolute inset-x-0 bottom-0 h-px" />

      <div ref={contentRef} className="flex flex-col items-center">
        {/*
          The still is UNMOUNTED once the animation is up, not just faded to
          zero. lottie-react sizes its own SVG from the composition, so a
          transparent-but-present still sat in the layout beside it and the mark
          appeared twice. Overflow is clamped for the same reason.
        */}
        <div className="relative h-[clamp(104px,13vw,168px)] w-[clamp(104px,13vw,168px)] overflow-hidden">
          {/* Server-rendered and prioritised: this is the page's LCP element.
              It stays mounted and fades out rather than unmounting — an
              unmounted node makes its own preload look unused. */}
          <Image
            src={logoMark}
            alt="Maavi Decor"
            fill
            priority
            sizes="168px"
            className={`object-contain transition-opacity duration-500 ease-editorial ${
              lottieReady ? 'opacity-0' : 'opacity-100'
            }`}
          />

          <div
            aria-hidden
            className={`absolute inset-0 [&_svg]:h-full [&_svg]:w-full ${
              lottieReady ? 'opacity-100' : 'opacity-0'
            } transition-opacity duration-500 ease-editorial`}
          >
            <LottieLogo onReady={handleLottieReady} />
          </div>
        </div>

        {/* progress — a hairline, the same device that structures the page */}
        <span className="relative mt-10 block h-px w-[clamp(88px,12vw,132px)] bg-sage/20">
          <span
            ref={barRef}
            className="absolute inset-y-0 left-0 block w-full origin-left scale-x-0 bg-mist"
          />
        </span>
      </div>
    </div>
  );
}
