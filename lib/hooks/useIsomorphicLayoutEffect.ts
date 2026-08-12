import { useEffect, useLayoutEffect } from 'react';

/**
 * Entry animations must set their state before paint, but useLayoutEffect
 * warns during SSR. This resolves to useEffect on the server and
 * useLayoutEffect in the browser.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;
