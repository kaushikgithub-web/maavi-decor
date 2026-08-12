'use client';

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';
import { APERTURE } from '@/lib/motion';

interface ApertureProps {
  children: ReactNode;
  className?: string;
  /** Render the wrapper as something other than a div — figure, li, section. */
  as?: ElementType;
  /** Milliseconds to hold before opening. Use for staggered fields. */
  delay?: number;
  /** Override the 900ms default. Set-pieces only. */
  duration?: number;
  /** Fraction of the element that must be visible before it opens. */
  threshold?: number;
  /** Open immediately on mount instead of waiting for the viewport. */
  eager?: boolean;
}

/**
 * THE SIGNATURE — §1.3.
 *
 * An arch-topped rectangle that opens from a narrow vertical slit at the
 * horizontal centre, growing outward and upward until it fills its frame.
 * 900ms, expo-out, always the same origin, always the same direction.
 *
 * Every image reveal, every section transition, the menu, the Moodboard and the
 * cursor all use this one component. It is the thing people will describe to a
 * friend, so it is implemented once and never re-invented.
 *
 * ── Two structural decisions worth knowing before editing ──
 *
 * 1. The shape lives in two `@property`-registered custom properties (see
 *    globals.css), so the browser interpolates them natively. There is no
 *    per-frame JavaScript here — this component only decides *when* to flip a
 *    data attribute. That is what keeps forty instances cheap.
 *
 * 2. The observed node and the clipped node are DIFFERENT ELEMENTS, and they
 *    have to be. Chromium computes `intersectionRatio` against the element's
 *    CLIPPED box, so an element wearing this clip-path reports a ratio of about
 *    0.01 no matter where it sits on screen — it can never cross a meaningful
 *    threshold, and it would stay shut forever. Observing an unclipped wrapper
 *    is the fix. Collapsing these two elements back into one will silently
 *    break every reveal on the site.
 */
export function Aperture({
  children,
  className,
  as: Tag = 'div',
  delay = 0,
  duration = APERTURE.durationMs,
  threshold = 0.12,
  eager = false,
}: ApertureProps) {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (eager) {
      setOpen(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    // No IntersectionObserver (or no JS at all) must never mean a hidden page.
    if (typeof IntersectionObserver === 'undefined') {
      setOpen(true);
      return;
    }

    // Already on screen at mount? Open without waiting for an intersection
    // event that will never arrive. This covers anchor links, reloads at a
    // scroll offset, and back-navigation scroll restoration — all of which
    // place content in view without ever crossing the observer's boundary.
    const rect = node.getBoundingClientRect();
    const viewport = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < viewport && rect.bottom > 0) {
      setOpen(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setOpen(true);
        observer.disconnect();
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [eager, threshold]);

  return (
    <Tag ref={ref} className={cn('relative', className)}>
      <div
        data-aperture={open ? 'open' : 'closed'}
        className="aperture absolute inset-0"
        style={
          {
            '--ap-duration': `${duration}ms`,
            '--ap-delay': `${delay}ms`,
          } as React.CSSProperties
        }
      >
        {children}
      </div>
    </Tag>
  );
}
