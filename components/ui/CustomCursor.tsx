'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';

/**
 * A 6px dot with a 34px trailing ring.
 *
 * The dot tracks almost instantly so precision never suffers; the ring trails
 * at 0.55s so the cursor carries inertia. That gap is the entire effect —
 * accuracy where it matters, weight where it's felt.
 *
 * Structure note: position and size are animated on SEPARATE nodes. The outer
 * node owns the transform (GSAP x/y); the inner node owns width/height and
 * keeps itself centred with a static translate. Animating both on one element
 * would make GSAP overwrite the centring transform.
 *
 * Elements opt in with `data-cursor` and, optionally, `data-cursor-label`.
 * Fine pointers only; not rendered at all under reduced motion.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const ringInnerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduce.matches) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const ring = ringRef.current;
    const ringInner = ringInnerRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!ring || !ringInner || !dot || !label) return;

    document.body.dataset.cursorActive = 'true';

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.55, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.55, ease: 'power3.out' });
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power2.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power2.out' });

    let visible = false;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      if (!visible) {
        visible = true;
        gsap.to([ring, dot], { autoAlpha: 1, duration: 0.35 });
      }
      ringX(event.clientX);
      ringY(event.clientY);
      dotX(event.clientX);
      dotY(event.clientY);
    };

    const onOver = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]');
      if (!target) return;

      const mode = target.dataset.cursor; // 'link' | 'media' | 'play'
      const caption = target.dataset.cursorLabel ?? '';

      label.textContent = caption;
      gsap.to(ringInner, {
        width: caption ? 76 : 52,
        height: caption ? 76 : 52,
        borderColor: 'rgba(218, 241, 222, 0.9)',
        backgroundColor: mode === 'media' ? 'rgba(218, 241, 222, 0.06)' : 'rgba(0,0,0,0)',
        duration: 0.42,
        ease: 'power3.out',
      });
      gsap.to(dot, { scale: caption ? 0 : 0.4, duration: 0.32, ease: 'power3.out' });
      gsap.to(label, { autoAlpha: caption ? 1 : 0, duration: 0.3 });
    };

    const onOut = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]');
      if (!target) return;
      const next = event.relatedTarget as HTMLElement | null;
      if (next && next.closest('[data-cursor]') === target) return;

      gsap.to(ringInner, {
        width: 34,
        height: 34,
        borderColor: 'rgba(142, 182, 155, 0.55)',
        backgroundColor: 'rgba(0,0,0,0)',
        duration: 0.42,
        ease: 'power3.out',
      });
      gsap.to(dot, { scale: 1, duration: 0.32, ease: 'power3.out' });
      gsap.to(label, { autoAlpha: 0, duration: 0.24 });
    };

    const onLeaveWindow = () => {
      visible = false;
      gsap.to([ring, dot], { autoAlpha: 0, duration: 0.3 });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointerout', onOut);
    document.addEventListener('pointerleave', onLeaveWindow);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
      document.removeEventListener('pointerleave', onLeaveWindow);
      delete document.body.dataset.cursorActive;
      gsap.killTweensOf([ring, ringInner, dot, label]);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    /* Above every overlay. The cursor replaces the native pointer, so anything
       that paints over it leaves the user with no pointer at all — which is what
       happened on the Moodboard drawer at z-150. */
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[300] hidden overflow-hidden lg:block">
      {/* transform layer */}
      <div ref={ringRef} className="absolute left-0 top-0 opacity-0 will-change-transform">
        {/* size layer */}
        <div
          ref={ringInnerRef}
          className="absolute flex h-[34px] w-[34px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-sage/55"
        >
          <span
            ref={labelRef}
            className="whitespace-nowrap font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-mist opacity-0"
          />
        </div>
      </div>

      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-[6px] w-[6px] rounded-full bg-mist opacity-0 will-change-transform"
        style={{ marginLeft: '-3px', marginTop: '-3px' }}
      />
    </div>
  );
}
