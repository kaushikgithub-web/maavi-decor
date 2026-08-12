'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useMoodboard } from '@/lib/moodboard/MoodboardProvider';
import { prefersReducedMotion } from '@/lib/motion';

/**
 * Save feedback — §1.4.
 *
 * A 6px dot travels from the saved image to the nav counter along a bezier,
 * 500ms. This is the only element on the entire site permitted to fly. It
 * earns the exception because it is the one moment where the interface has to
 * tell you *where something went*.
 */
export function SaveFlyDot() {
  const dotRef = useRef<HTMLSpanElement>(null);
  const { count, lastOrigin } = useMoodboard();
  const previousCount = useRef(count);

  useEffect(() => {
    const grew = count > previousCount.current;
    previousCount.current = count;

    if (!grew || !lastOrigin || prefersReducedMotion()) return;

    const dot = dotRef.current;
    const target = document.querySelector<HTMLElement>('[data-moodboard-counter]');
    if (!dot || !target) return;

    const to = target.getBoundingClientRect();
    const fromX = lastOrigin.left + lastOrigin.width / 2;
    const fromY = lastOrigin.top + lastOrigin.height / 2;
    const toX = to.left + to.width / 2;
    const toY = to.top + to.height / 2;

    gsap.killTweensOf(dot);
    gsap
      .timeline()
      .set(dot, { x: fromX, y: fromY, autoAlpha: 1, scale: 1 })
      // Y resolves faster than X, which bends the straight line into an arc
      // without needing the MotionPath plugin.
      .to(dot, { x: toX, duration: 0.5, ease: 'power2.inOut' }, 0)
      .to(dot, { y: toY, duration: 0.5, ease: 'power2.in' }, 0)
      .to(dot, { autoAlpha: 0, scale: 0.4, duration: 0.18, ease: 'power2.in' }, '-=0.1')
      .to(target, { scale: 1.18, duration: 0.14, ease: 'power2.out' }, '-=0.22')
      .to(target, { scale: 1, duration: 0.28, ease: 'power3.out' });
  }, [count, lastOrigin]);

  return (
    <span
      ref={dotRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[130] block h-[6px] w-[6px] rounded-full bg-mist opacity-0"
      style={{ marginLeft: '-3px', marginTop: '-3px' }}
    />
  );
}
