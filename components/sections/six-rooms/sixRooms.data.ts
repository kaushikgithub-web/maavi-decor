import type { StaticImageData } from 'next/image';
import livingRoom from '@/app/assets/real/collections/living-room.jpg';
import bedroom from '@/app/assets/real/collections/bedroom.jpg';
import dining from '@/app/assets/real/collections/dining.jpg';
import wallDecor from '@/app/assets/real/collections/wall-decor.jpg';
import lighting from '@/app/assets/real/collections/lighting.jpg';
import decorAccents from '@/app/assets/real/collections/decor-accents.jpg';

export interface CollectionCover {
  id: string;
  name: string;
  /** The cover line. Four words maximum — this is a magazine, not a banner. */
  coverLine: string;
  href: string;
  src: StaticImageData;
  alt: string;
  /** Alternates so no two adjacent panels share a composition. */
  variant: 'bleed' | 'split';
  /** Which side the photograph sits on in a split panel. */
  side?: 'left' | 'right';
  /** Per-image focal point; these crops differ a lot at 88vh. */
  position: string;
}

/**
 * §03 — six magazine covers, not six categories.
 *
 * All six are shot at the same hour so the set reads as one issue. Cover lines
 * are written, never generated: they describe a feeling about a room, and none
 * of them names a product.
 */
export const COLLECTIONS: CollectionCover[] = [
  {
    id: 'living-room',
    name: 'Living Room',
    coverLine: 'For the room everyone ends up in',
    href: '/collections/living-room',
    src: livingRoom,
    alt: 'A velvet sofa styled with hand-embroidered floral cushions',
    variant: 'bleed',
    position: 'center 38%',
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    coverLine: 'Quiet, and kept that way',
    href: '/collections/bedroom',
    src: bedroom,
    alt: 'Hand-embroidered floral cushions with pom-pom trim',
    variant: 'split',
    side: 'right',
    position: 'center 45%',
  },
  {
    id: 'dining',
    name: 'Dining',
    coverLine: 'Set for eight, or for Tuesday',
    href: '/collections/dining',
    src: dining,
    alt: 'A hand-painted floral platter styled with fruit, olives and cheese on a rustic wood table',
    variant: 'bleed',
    position: 'center 40%',
  },
  {
    id: 'wall-decor',
    name: 'Wall Decor',
    coverLine: 'The first thing they see',
    href: '/collections/wall-decor',
    src: wallDecor,
    alt: 'A set of three hammered brass wall plates with a floral border',
    variant: 'split',
    side: 'left',
    position: 'center 45%',
  },
  {
    id: 'lighting',
    name: 'Lighting',
    coverLine: 'Everything changes after six',
    href: '/collections/lighting',
    src: lighting,
    alt: 'Three steel lanterns lit with candles against a dark backdrop',
    variant: 'bleed',
    position: 'center 40%',
  },
  {
    id: 'decor-accents',
    name: 'Decor Accents',
    coverLine: 'Small things, chosen slowly',
    href: '/collections/decor-accents',
    src: decorAccents,
    alt: 'Gold walnut-shaped gift boxes filled with dry fruit and marigold',
    variant: 'split',
    side: 'right',
    position: 'center 45%',
  },
];
