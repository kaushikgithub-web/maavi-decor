import type { StaticImageData } from 'next/image';
import modern from '@/app/assets/styles/modern.jpg';
import minimal from '@/app/assets/styles/minimal.jpg';
import japandi from '@/app/assets/styles/japandi.jpg';
import luxury from '@/app/assets/styles/luxury.jpg';
import classic from '@/app/assets/styles/classic.jpg';
import contemporary from '@/app/assets/styles/contemporary.jpg';
import earthy from '@/app/assets/styles/earthy.jpg';

export interface StyleTile {
  id: string;
  name: string;
  /** Three words. Not a sentence, not a tagline. */
  descriptor: string;
  href: string;
  src: StaticImageData;
  alt: string;
  /** Desktop mosaic placement — no two tiles share a size. */
  area: string;
  /** Mobile aspect, varied so the two columns never line up. */
  mobileRatio: string;
  position: string;
}

/**
 * §05 — seven material vignettes.
 *
 * Each tile is a corner, a texture or a pairing — never a whole room. A room
 * would compete with §04; a vignette teaches the eye what the word means.
 */
export const STYLES: StyleTile[] = [
  {
    id: 'modern',
    name: 'Modern',
    descriptor: 'Soft · Sculptural · Quiet',
    href: '/styles/modern',
    src: modern,
    alt: 'A sage bouclé armchair against a pale panelled wall with an olive branch',
    area: 'lg:col-start-1 lg:col-end-6 lg:row-start-1 lg:row-end-5',
    mobileRatio: 'aspect-[4/5]',
    position: 'center 45%',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    descriptor: 'One · Thing · Only',
    href: '/styles/minimal',
    src: minimal,
    alt: 'A single leaf in a shaft of daylight against a bare wall',
    area: 'lg:col-start-7 lg:col-end-10 lg:row-start-1 lg:row-end-4',
    mobileRatio: 'aspect-[1/1]',
    position: 'center 50%',
  },
  {
    id: 'japandi',
    name: 'Japandi',
    descriptor: 'Low · Warm · Restrained',
    href: '/styles/japandi',
    src: japandi,
    alt: 'A low bed with dark pillows beside a sculptural object on a timber table',
    area: 'lg:col-start-10 lg:col-end-13 lg:row-start-2 lg:row-end-7',
    mobileRatio: 'aspect-[3/4]',
    position: 'center 48%',
  },
  {
    id: 'classic',
    name: 'Classic',
    descriptor: 'Carved · Candlelit · Deep',
    href: '/styles/classic',
    src: classic,
    alt: 'A velvet chair and candelabra beneath a dark arched alcove',
    area: 'lg:col-start-6 lg:col-end-10 lg:row-start-4 lg:row-end-8',
    mobileRatio: 'aspect-[4/5]',
    position: 'center 42%',
  },
  {
    id: 'luxury',
    name: 'Luxury',
    descriptor: 'Velvet · Brass · Shadow',
    href: '/styles/luxury',
    src: luxury,
    alt: 'A buttoned velvet chair against a black panelled wall under a chandelier',
    area: 'lg:col-start-1 lg:col-end-6 lg:row-start-5 lg:row-end-10',
    mobileRatio: 'aspect-[3/4]',
    position: 'center 46%',
  },
  {
    id: 'earthy',
    name: 'Earthy',
    descriptor: 'Clay · Grain · Hand',
    href: '/styles/earthy',
    src: earthy,
    alt: 'Textured stoneware vessels grouped on a rust-toned ground',
    area: 'lg:col-start-6 lg:col-end-10 lg:row-start-8 lg:row-end-11',
    mobileRatio: 'aspect-[1/1]',
    position: 'center 50%',
  },
  {
    id: 'contemporary',
    name: 'Contemporary',
    descriptor: 'Graphic · Matte · Spare',
    href: '/styles/contemporary',
    src: contemporary,
    alt: 'Matte black vessels arranged on a pale ledge with graphic dividing lines',
    area: 'lg:col-start-10 lg:col-end-13 lg:row-start-7 lg:row-end-11',
    mobileRatio: 'aspect-[4/5]',
    position: 'center 50%',
  },
];
