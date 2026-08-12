/**
 * The motion contract — §2.6 of the architecture.
 *
 * Every duration and curve on the site resolves from here. If a value isn't in
 * this file it doesn't ship. Nothing under 200ms (reads cheap), nothing over
 * 800ms unless it is a named set-piece.
 */

export const EASE = {
  /** The aperture, and every reveal that follows its language. */
  aperture: 'expo.out',
  apertureCss: 'cubic-bezier(0.16, 1, 0.3, 1)',
  /** Anything scroll-linked. Scrubbed motion must never carry its own easing —
   *  it fights the user's hand. */
  scrub: 'none',
  /** Hover, focus, press. */
  ui: 'cubic-bezier(0.33, 1, 0.68, 1)',
  uiGsap: 'power3.out',
  /** Two-sided moves that leave and return. */
  inOut: 'expo.inOut',
} as const;

export const DUR = {
  micro: 0.24,
  ui: 0.32,
  rule: 1.0,
  reveal: 0.9,
  setPiece: 1.8,
} as const;

/** Aperture timing, mirrored from globals.css so JS and CSS never drift. */
export const APERTURE = {
  durationMs: 900,
  staggerMs: 90,
} as const;

export const SCRUB = {
  /** ScrollTrigger scrub values. Higher = more lag = more weight. */
  light: 0.4,
  standard: 0.6,
  heavy: 0.9,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}
