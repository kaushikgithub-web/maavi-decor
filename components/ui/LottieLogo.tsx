'use client';

import Lottie, { type LottieRefCurrentProps } from 'lottie-react';
import { useEffect, useRef } from 'react';
import animationData from '@/app/assets/hero/logo/logo_animation.json';

/**
 * The source animation runs 5s at 60fps. Nobody should be held at a threshold
 * for five seconds, and cutting the mark off mid-draw looks broken — so it is
 * played at 2.2×, finishing in ~2.3s, and the preloader's floor is set just
 * above that. The mark always completes; the wait stays civil.
 */
const SPEED = 2.2;

interface LottieLogoProps {
  /** Fires once this chunk has actually mounted, so the swap from the static
   *  mark happens when the animation is genuinely on screen — not before. */
  onReady?: () => void;
  /** Fires when the mark has finished drawing. */
  onComplete?: () => void;
}

/**
 * The animated wordmark, loaded as its own chunk.
 *
 * Deliberately isolated in a file of its own so `next/dynamic` can split
 * lottie-web (~85 kB gzip) and the 199 kB animation JSON out of the first
 * load. The preloader shows the static PNG until this arrives, so the brand is
 * on screen immediately either way.
 */
export default function LottieLogo({ onReady, onComplete }: LottieLogoProps) {
  const lottieRef = useRef<LottieRefCurrentProps>(null);

  useEffect(() => {
    lottieRef.current?.setSpeed(SPEED);
    onReady?.();
  }, [onReady]);

  return (
    <Lottie
      lottieRef={lottieRef}
      animationData={animationData}
      loop={false}
      autoplay
      onComplete={onComplete}
      rendererSettings={{ preserveAspectRatio: 'xMidYMid meet' }}
      className="h-full w-full"
    />
  );
}
