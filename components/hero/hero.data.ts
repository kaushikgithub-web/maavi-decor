/**
 * Every asset path and every word of copy in the hero lives here.
 * Art direction is data; the components are only a frame for it.
 *
 * ── ASSET BRIEF ────────────────────────────────────────────────────────────
 * The hero background is a static import so Next.js knows its intrinsic size
 * at build time. All three frames below are our own studio and lifestyle
 * photography.
 * ───────────────────────────────────────────────────────────────────────────
 */

import type { StaticImageData } from 'next/image';
import heroRoom01 from '@/app/assets/real/hero/hero_living_room.jpg';
import heroRoom02 from '@/app/assets/real/hero/marigold-ottoman.jpg';
import heroRoom03 from '@/app/assets/real/hero/hero_lanterns.jpeg';

export interface HeroSlide {
  id: string;
  src: StaticImageData;
  alt: string;
  /** object-position, tuned per crop — desktop and mobile frame differently. */
  position: string;
  positionMobile: string;
  source: string;
}

/**
 * Three frames, one studio.
 *
 * A living room styled with our hand-embroidered cushions, a tablescape shot
 * with our hand-painted platter, and a still life of our lanterns lit at dusk.
 * Warm, low light throughout so the rotation reads as one shoot rather than a
 * slideshow.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'living-room',
    src: heroRoom01,
    alt: 'A velvet sofa styled with hand-embroidered floral cushions in a warm, plant-filled living room',
    position: 'center 40%',
    positionMobile: '50% 30%',
    source: 'Maavi Decor studio',
  },
  {
    id: 'tablescape',
    src: heroRoom02,
    alt: 'A hand-painted floral platter set with snacks on a rustic wood table',
    position: 'center 35%',
    positionMobile: '50% 25%',
    source: 'Maavi Decor studio',
  },
  {
    id: 'lanterns',
    src: heroRoom03,
    alt: 'A trio of steel lanterns lit with candles against a dark backdrop',
    position: 'center 40%',
    positionMobile: '50% 35%',
    source: 'Maavi Decor studio',
  },
];

/** Time each frame holds before the next begins. */
export const HERO_SLIDE_INTERVAL_MS = 4000;
/** Crossfade length. Long enough to read as a dissolve, not a cut. */
export const HERO_SLIDE_FADE_MS = 1500;

/** A run of display type. `i` sets Cormorant italic — used for one word only. */
export interface HeadlineRun {
  t: string;
  i?: boolean;
}
export type HeadlineLine = HeadlineRun[];

export interface CollectionPlate {
  id: string;
  name: string;
  descriptor: string;
  href: string;
  src: string;
  alt: string;
}

export const HERO_MEDIA = {
  /**
   * The video layer is dormant. Flip `videoEnabled` to true once real footage
   * exists and it cross-fades over the still with no other change required.
   * 4K, muted, seamless 10–14s loop. Locked-off or slow dolly only.
   */
  videoEnabled: false,
  videoWebm: '/media/hero/hero-loop.webm',
  videoMp4: '/media/hero/hero-loop.mp4',
} as const;

export const HERO_COPY = {
  eyebrowLeft: 'Vol. 01 — The Long Afternoon',
  eyebrowRight: 'Autumn · Winter MMXXVI',
  /**
   * Hand-set line breaks. These are art direction, not text wrapping — see the
   * Hero rationale for why SplitType is not used on the display type.
   *
   * Two lines, not three: the type lives in the left column beside a
   * photograph, so a taller stack would either shrink the face or crowd the
   * room. Both lines run 17 characters, which gives an even rag without
   * looking justified.
   */
  headline: [
    [{ t: 'Curated Interiors' }],
    [{ t: 'for ', i: true }, { t: 'Modern Living' }],
  ] as HeadlineLine[],
  lede: 'Objects made slowly, for rooms that are lived in. Sourced, styled and shipped from our studio to homes across India.',
  primaryCta: { label: 'Explore Collections', href: '/collections' },
  secondaryCta: { label: 'Watch Our Story', href: '/story' },
  signature: 'Handcrafted in India',
  scrollCue: 'Scroll',
} as const;

export const HERO_COLLECTIONS: CollectionPlate[] = [
  {
    id: 'ceramics',
    name: 'Ceramics',
    descriptor: 'Stoneware · Glazed',
    href: '/collections/ceramics',
    src: '/media/hero/collection-ceramics.jpg',
    alt: 'Grouped stoneware vessels in warm afternoon light',
  },
  {
    id: 'lighting',
    name: 'Lighting',
    descriptor: 'Brass · Linen',
    href: '/collections/lighting',
    src: '/media/hero/collection-lighting.jpg',
    alt: 'Brass floor lamp beside a linen curtain',
  },
  {
    id: 'mirrors',
    name: 'Mirrors',
    descriptor: 'Oak · Arched',
    href: '/collections/mirrors',
    src: '/media/hero/collection-mirrors.jpg',
    alt: 'Arched oak-framed mirror on a lime plaster wall',
  },
  // Held back from the hero — these belong to the Collections section.
  // Kept here so the strip can be extended without touching components.
  {
    id: 'wall-decor',
    name: 'Wall Decor',
    descriptor: 'Art · Relief',
    href: '/collections/wall-decor',
    src: '/media/hero/collection-wall-decor.jpg',
    alt: 'Framed abstract works above a low console',
  },
  {
    id: 'plants',
    name: 'Plants',
    descriptor: 'Sculptural · Faux',
    href: '/collections/plants',
    src: '/media/hero/collection-plants.jpg',
    alt: 'Large sculptural plant in a terracotta planter',
  },
  {
    id: 'accents',
    name: 'Decor Accents',
    descriptor: 'Trays · Objects',
    href: '/collections/accents',
    src: '/media/hero/collection-accents.jpg',
    alt: 'Marble tray with small decorative objects',
  },
];

/** Three on desktop. Four would crowd; six would be a catalogue. */
export const HERO_COLLECTION_COUNT = 3;
