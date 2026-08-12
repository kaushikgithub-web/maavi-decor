'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useIsomorphicLayoutEffect } from '@/lib/hooks/useIsomorphicLayoutEffect';
import { onReveal } from '@/lib/reveal';

import { HeroBackdrop } from './HeroBackdrop';
import { HeroMeta } from './HeroMeta';
import { HeroStatement } from './HeroStatement';
import { ScrollCue } from './ScrollCue';

/**
 * ════════════════════════════════════════════════════════════════════════════
 * SECTION 01 — HERO
 *
 * The photograph is the room. The interface is what is printed on the glass in
 * front of it — flat planes, sharp corners, hairlines — so the room stays the
 * only real thing on screen.
 *
 * COMPOSITION, read from the photograph itself:
 *   The frame's dark mass is on the left and its light is on the right, so all
 *   type occupies the left column inside the heavy end of the scrim, and the
 *   right two-thirds — arch, chair, plant, window — are left completely alone.
 *   Two horizontal rules close the top and bottom. Nothing is pasted over the
 *   parts of the picture that are doing the work.
 *
 * ONE timeline owns the entry. Children are presentational and expose targets
 * through data-attributes; they never run their own animation. Component-owned
 * timelines desynchronise the moment one of them mounts late, and the entry
 * sequence is the whole first impression.
 *
 * It starts when the preloader hands off, so the sequence is never spent behind
 * a covered screen.
 *
 * ORDER OF ATTENTION — light → place → name → thought → invitation → objects.
 *
 * MOTION LEDGER (deliberately short):
 *   · entry reveal, once
 *   · scroll-linked departure
 *   · hover transitions on interactive elements
 * No idle motion, no floating, no drift, no pointer parallax, no shadows.
 * ════════════════════════════════════════════════════════════════════════════
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => onReveal(() => setRevealed(true)), []);

  // Failsafe: if the preloader never hands off, the hero must still arrive.
  useEffect(() => {
    const timer = window.setTimeout(() => setRevealed(true), 6000);
    return () => window.clearTimeout(timer);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!revealed) return;

    const ctx = gsap.context(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      /* ── Reduced motion: no sequence, no scrub, no scale. Just arrive. ── */
      if (reduce) {
        gsap.set('[data-anim="veil"]', { autoAlpha: 0 });
        gsap.set(
          '[data-anim="rule-top"], [data-anim="rule-bottom"], [data-anim="rule-lede"]',
          { scaleX: 1 }
        );
        gsap.set('[data-anim-line]', { yPercent: 0, y: 0 });
        gsap.set(
          [
            '[data-anim="meta"]',
            '[data-anim="lede"]',
            '[data-anim="cta"]',
            '[data-anim="collections-label"]',
            '[data-anim="collection"]',
            '[data-anim="scroll-cue"]',
          ].join(', '),
          { autoAlpha: 1, y: 0 }
        );
        return;
      }

      /* ══ ENTRY ═══════════════════════════════════════════════════════════ */
      const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.1 } });

      tl
        // Light. The room resolves out of darkness while un-scaling — a lens
        // settling, not a slideshow transition.
        .to('[data-anim="veil"]', { autoAlpha: 0, duration: 1.5, ease: 'power2.inOut' }, 0)
        .fromTo(
          '[data-anim="media"]',
          { scale: 1.12 },
          { scale: 1.03, duration: 2.6, ease: 'expo.out' },
          0
        )

        // Place. The mark, the season, and the rule that turns a viewport
        // into a spread.
        .fromTo('[data-anim="meta"]', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0 }, 0.3)
        .to('[data-anim="rule-top"]', { scaleX: 1, duration: 1.5, ease: 'expo.inOut' }, 0.38)

        // Name. Lines rise, never characters — character stagger on a serif
        // display face reads cheap and is a 2021 tell.
        //
        // `y: 0` is load-bearing, not noise. The SSR entry state is an inline
        // `translateY(112%)`, which computes to a matrix — so GSAP reads it back
        // as y:93.99px / yPercent:0, not as yPercent:112. Animating yPercent
        // alone drives it to 0 and leaves the pixel offset in place, and the
        // headline stays parked one line-height below its mask, invisible.
        // Zeroing both channels is what actually clears the offset.
        .fromTo(
          '[data-anim-line]',
          { yPercent: 112, y: 0 },
          { yPercent: 0, y: 0, duration: 1.3, stagger: 0.09 },
          0.66
        )

        // Thought.
        .to('[data-anim="rule-lede"]', { scaleX: 1, duration: 1.0 }, 1.24)
        .fromTo('[data-anim="lede"]', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0 }, 1.32)

        // Invitation.
        .fromTo(
          '[data-anim="cta"]',
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.95, stagger: 0.08 },
          1.5
        )

        // Frame closes.
        .to('[data-anim="rule-bottom"]', { scaleX: 1, duration: 1.4, ease: 'expo.inOut' }, 1.9)
        .to('[data-anim="scroll-cue"]', { autoAlpha: 1, duration: 0.9 }, 2.1);

      /* ══ DEPARTURE ═══════════════════════════════════════════════════════
         The hero does not cut — it recedes. The room keeps pushing forward
         while the content lifts away at different rates, so whatever comes
         next surfaces from behind it rather than replacing it.
         `immediateRender: false` is essential: without it these tweens record
         their start values before the entry timeline has finished.
         ═══════════════════════════════════════════════════════════════════ */
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          '[data-anim="media"]',
          { scale: 1.03, yPercent: 0 },
          { scale: 1.18, yPercent: 6, ease: 'none', immediateRender: false },
          0
        )
        .to('[data-anim="scrim-deep"]', { opacity: 0.55, ease: 'none' }, 0);

      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: '72% top',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        })
        .to('[data-scroll="statement"]', { yPercent: -13, autoAlpha: 0, ease: 'none' }, 0)
        .to('[data-scroll="chrome"]', { autoAlpha: 0, ease: 'none' }, 0);
    }, root);

    return () => ctx.revert();
  }, [revealed]);

  return (
    <section
      ref={root}
      aria-label="Maavi Decor — curated interiors for modern living"
      className="relative isolate h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink"
    >
      {/* LAYER 1 — the room */}
      <HeroBackdrop />

      {/* LAYERS 3–5 — type, collections and chrome, on the grid */}
      <div className="relative z-20 mx-auto flex h-full max-w-[1680px] flex-col px-[var(--spacing-margin)]">
        <div data-scroll="chrome">
          <HeroMeta />
        </div>

        {/*
          Statement and strip both stay in normal flow at every breakpoint, so
          flexbox — not arithmetic — guarantees they never overlap. `min-h-0` is
          required: a flex child defaults to `min-height: auto` and refuses to
          shrink below its content, which on a 720px laptop pushed the closing
          rule clean out of the frame.
        */}
        {/* The collection plates were removed from the hero: three small
            thumbnails competed with the headline and pre-empted §03, which
            introduces the same collections properly, at full scale. */}
        <div className="relative flex min-h-0 flex-1 flex-col justify-end pb-[2vh] pt-[clamp(0.75rem,2.6vh,2rem)] lg:justify-center lg:pb-0">
          <div data-scroll="statement" className="w-full will-change-transform">
            <HeroStatement />
          </div>
        </div>

        <div data-scroll="chrome">
          <ScrollCue />
        </div>
      </div>
    </section>
  );
}
