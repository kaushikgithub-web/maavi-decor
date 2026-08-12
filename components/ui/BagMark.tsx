'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/motion';
import { cn } from '@/lib/utils/cn';

/**
 * The bag mark.
 *
 * Drawn as inline SVG rather than shipped as a Lottie: at this size a Lottie
 * would cost ~40 kB of JSON plus the player, to animate two paths. This is
 * 1 kB, it matches the 1.25px stroke of the rest of the icon set exactly, and
 * the stroke draws with the same expo curve as the aperture.
 *
 * The handle lifts, then the body draws — a bag being picked up. It plays once
 * on mount and again whenever `trigger` changes, so the nav can replay it when
 * an item is added. It never loops; nothing on this site moves while idle.
 *
 * If a licensed .json arrives later, swap the internals for <LottieLogo>-style
 * rendering; the props here are deliberately player-agnostic.
 */
export function BagMark({
  size = 18,
  className,
  trigger = 0,
}: {
  size?: number;
  className?: string;
  trigger?: number;
}) {
  const bodyRef = useRef<SVGPathElement>(null);
  const handleRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const body = bodyRef.current;
    const handle = handleRef.current;
    if (!body || !handle) return;

    if (prefersReducedMotion()) {
      gsap.set([body, handle], { strokeDashoffset: 0, y: 0 });
      return;
    }

    const bodyLength = body.getTotalLength();
    const handleLength = handle.getTotalLength();

    const tl = gsap.timeline();
    tl.set(body, { strokeDasharray: bodyLength, strokeDashoffset: bodyLength })
      .set(handle, { strokeDasharray: handleLength, strokeDashoffset: handleLength, y: -1.5 })
      .to(handle, { strokeDashoffset: 0, duration: 0.5, ease: 'expo.out' }, 0)
      .to(handle, { y: 0, duration: 0.6, ease: 'expo.out' }, 0.12)
      .to(body, { strokeDashoffset: 0, duration: 0.7, ease: 'expo.out' }, 0.16);

    return () => {
      tl.kill();
    };
  }, [trigger]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden
      className={cn('shrink-0', className)}
    >
      {/* the handle — a half-arch, echoing the aperture */}
      <path
        ref={handleRef}
        d="M6 6.5V5a3 3 0 0 1 6 0v1.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="square"
      />
      {/* the body */}
      <path
        ref={bodyRef}
        d="M3.25 6.5h11.5L14 15.5H4L3.25 6.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}
