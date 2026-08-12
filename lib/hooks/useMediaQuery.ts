'use client';

import { useEffect, useState } from 'react';

/**
 * SSR-safe media query. Always returns `false` on the first render so server
 * and client markup agree, then settles after hydration.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);

    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export const usePrefersReducedMotion = () =>
  useMediaQuery('(prefers-reduced-motion: reduce)');

export const useIsFinePointer = () =>
  useMediaQuery('(hover: hover) and (pointer: fine)');
