'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import {
  HERO_MEDIA,
  HERO_SLIDES,
  HERO_SLIDE_FADE_MS,
  HERO_SLIDE_INTERVAL_MS,
} from './hero.data';

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/**
 * LAYER 1 — the room.
 *
 * Three deep-green interiors dissolving into one another every 4s. Chosen and
 * cropped so the sequence reads as one shoot, not a slideshow: each frame keeps
 * its dark mass on the left under the type and its light on the right. The
 * transition is a straight opacity dissolve — no zoom, no slide, no pan. A
 * moving frame under fixed type is what makes carousels feel cheap.
 *
 * The scrims below are graded against the SET, not one picture. Reading them:
 *
 *   · left third   — flat deep-green wall, already dark      → the type field
 *   · centre       — furniture and arch, mid-dark            → left open
 *   · far right    — window light, the brightest zone        → pulled back
 *   · bottom fifth — rug and floor, the lightest             → floored
 *
 * A heavy left-to-right falloff carries the headline, a bottom scrim makes the
 * closing rule legible over the rug, a top band holds the meta row. Every stop
 * is #051F20 at varying opacity — a lens filter, not decoration, introducing no
 * colour the palette does not already own.
 */
export function HeroBackdrop() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [rotating, setRotating] = useState(false);
  const [index, setIndex] = useState(0);
  const [videoMounted, setVideoMounted] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  /* Frames 2..n mount only once frame 1 has painted, so the LCP image never
     competes with them for bandwidth. */
  useEffect(() => {
    if (!loaded || HERO_SLIDES.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    if (connection?.saveData) return;
    if (connection?.effectiveType && /^(slow-)?2g$/.test(connection.effectiveType)) return;

    const timer = window.setTimeout(() => setRotating(true), 600);
    return () => window.clearTimeout(timer);
  }, [loaded]);

  /* The rotation. Suspended while the tab is hidden — a carousel advancing to
     nobody is wasted battery, and it returns mid-dissolve when you come back. */
  useEffect(() => {
    if (!rotating) return;

    let timer = 0;
    const advance = () => setIndex((i) => (i + 1) % HERO_SLIDES.length);
    const start = () => {
      window.clearInterval(timer);
      timer = window.setInterval(advance, HERO_SLIDE_INTERVAL_MS);
    };
    const onVisibility = () => (document.hidden ? window.clearInterval(timer) : start());

    start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [rotating]);

  /* The video layer stays dormant until real footage exists. Flip the flag in
     hero.data.ts and it cross-fades over the stills with no other change. */
  useEffect(() => {
    if (!HERO_MEDIA.videoEnabled || !loaded) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (typeof window.requestIdleCallback === 'function') {
      const idle = window.requestIdleCallback(() => setVideoMounted(true), { timeout: 1500 });
      return () => window.cancelIdleCallback(idle);
    }
    const timer = window.setTimeout(() => setVideoMounted(true), 400);
    return () => window.clearTimeout(timer);
  }, [loaded]);

  useEffect(() => {
    if (!videoMounted) return;
    void videoRef.current?.play().catch(() => undefined);
  }, [videoMounted]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {!loaded && <div aria-hidden className="skeleton absolute inset-0" />}

      {/* transform layer — entry un-scale + scroll push, one matrix for the set */}
      <div data-anim="media" className="absolute inset-0 will-change-transform">
        {HERO_SLIDES.map((slide, i) => {
          const isFirst = i === 0;
          if (!isFirst && !rotating) return null;

          return (
            <Image
              key={slide.id}
              src={slide.src}
              alt=""
              aria-hidden
              fill
              priority={isFirst}
              placeholder="blur"
              quality={82}
              sizes="100vw"
              onLoad={isFirst ? () => setLoaded(true) : undefined}
              onError={isFirst ? () => setLoaded(true) : undefined}
              className={`hero-slide object-cover transition-opacity ease-editorial ${
                i === index && loaded ? 'opacity-100' : 'opacity-0'
              }`}
              style={
                {
                  '--slide-pos': slide.position,
                  '--slide-pos-mobile': slide.positionMobile,
                  transitionDuration: `${isFirst && !rotating ? 700 : HERO_SLIDE_FADE_MS}ms`,
                } as React.CSSProperties
              }
            />
          );
        })}

        {videoMounted && (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            aria-hidden
            tabIndex={-1}
            disablePictureInPicture
            onPlaying={() => setVideoPlaying(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[900ms] ease-editorial ${
              videoPlaying ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <source src={HERO_MEDIA.videoWebm} type="video/webm" />
            <source src={HERO_MEDIA.videoMp4} type="video/mp4" />
          </video>
        )}
      </div>

      {/*
        Colour unification. The set runs from olive plaster to petrol velvet;
        8% of #235347 on soft-light pulls them onto one axis without touching
        luminance and without introducing a hue the palette does not own.
      */}
      <div aria-hidden className="absolute inset-0 bg-fern opacity-[0.08] mix-blend-soft-light" />

      {/* LAYER 1b — the scrims, graded to the set (see block comment above) */}
      <div
        data-anim="scrim"
        aria-hidden
        className="absolute inset-0"
        style={{
          background: [
            'linear-gradient(90deg, rgba(5,31,32,0.92) 0%, rgba(5,31,32,0.84) 18%, rgba(5,31,32,0.58) 36%, rgba(5,31,32,0.26) 52%, rgba(5,31,32,0.06) 68%, rgba(5,31,32,0.02) 84%, rgba(5,31,32,0.22) 100%)',
            'linear-gradient(to top, rgba(5,31,32,0.80) 0%, rgba(5,31,32,0.32) 14%, rgba(5,31,32,0.05) 30%, rgba(5,31,32,0) 46%)',
            'linear-gradient(to bottom, rgba(5,31,32,0.68) 0%, rgba(5,31,32,0.44) 8%, rgba(5,31,32,0.12) 17%, rgba(5,31,32,0) 27%)',
          ].join(', '),
        }}
      />

      {/* Scroll-deepening plane — the room dims as it recedes behind Section 02. */}
      <div data-anim="scrim-deep" aria-hidden className="absolute inset-0 bg-ink opacity-0" />

      {/* LAYER 1c — paper grain. Ink on paper, not a photograph in a browser. */}
      <div aria-hidden className="grain pointer-events-none absolute inset-0" />

      {/* Entry veil — the room resolves out of darkness rather than snapping on. */}
      <div data-anim="veil" aria-hidden className="absolute inset-0 bg-ink" />
    </div>
  );
}
