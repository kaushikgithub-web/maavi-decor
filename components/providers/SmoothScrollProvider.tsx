'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';

interface ScrollContextValue {
  /** Freeze the page. Reference-counted: nested modals cannot unlock each other. */
  lock: () => void;
  unlock: () => void;
}

const ScrollContext = createContext<ScrollContextValue | null>(null);

/**
 * Momentum scroll — §2.6.
 *
 * lerp 0.085 gives the page weight without feeling laggy. Lenis drives
 * ScrollTrigger's update and GSAP's ticker drives Lenis' RAF, so scrubbed
 * animation and smooth scroll share one clock; two independent RAF loops is the
 * usual cause of scrub jitter.
 *
 * The lock is reference-counted and owned here rather than by each overlay.
 * Previously every modal set `document.body.style.overflow` independently and
 * restored whatever it happened to find on close — so opening the Moodboard
 * while the preloader was still up left the page permanently frozen, and
 * closing one overlay could unfreeze the page underneath another. Lenis also
 * kept scrolling behind them, because `overflow: hidden` does not stop a
 * momentum engine that scrolls the window itself.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const locks = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      syncTouch: false, // native momentum beats anything we simulate
      touchMultiplier: 1.6,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Sections mount lazily and fonts settle late; stale trigger positions are
    // the other common cause of "scroll feels broken".
    const refresh = () => ScrollTrigger.refresh();
    void document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh, { once: true });

    return () => {
      window.removeEventListener('load', refresh);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const apply = useCallback(() => {
    const locked = locks.current > 0;
    const root = document.documentElement;

    if (locked) {
      root.style.overflow = 'hidden';
      // Compensate for the scrollbar so the page does not shift sideways.
      const gap = window.innerWidth - root.clientWidth;
      root.style.paddingRight = gap > 0 ? `${gap}px` : '';
      lenisRef.current?.stop();
    } else {
      root.style.overflow = '';
      root.style.paddingRight = '';
      lenisRef.current?.start();
    }
  }, []);

  const lock = useCallback(() => {
    locks.current += 1;
    apply();
  }, [apply]);

  const unlock = useCallback(() => {
    locks.current = Math.max(0, locks.current - 1);
    apply();
  }, [apply]);

  /**
   * The value MUST be memoised. An inline object here is a new reference on
   * every render, which re-runs every `useScrollLock` effect, which locks and
   * re-renders — an infinite loop that also froze scrolling. The lock count
   * lives in a ref precisely so changing it never triggers a render.
   */
  const value = useMemo(() => ({ lock, unlock }), [lock, unlock]);

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}

export function useScrollLock(active: boolean) {
  const ctx = useContext(ScrollContext);

  useEffect(() => {
    if (!ctx || !active) return;
    ctx.lock();
    return () => ctx.unlock();
  }, [ctx, active]);
}
