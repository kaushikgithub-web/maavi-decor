import type { StaticImageData } from 'next/image';
import sheeshamCopperMasalaBox from '@/app/assets/real/products/sheesham-copper-masala-box.jpg';
import meadowMasalaBox from '@/app/assets/real/products/meadow-masala-box.jpg';
import nestingPyramidLanterns from '@/app/assets/real/products/nesting-pyramid-lanterns.jpg';
import jaliCandleLanterns from '@/app/assets/real/products/jali-candle-lanterns.jpg';
import leafTrioTrays from '@/app/assets/real/products/leaf-trio-trays.jpg';
import palmGroveTray from '@/app/assets/real/products/palm-grove-tray.jpg';
import bloomFootedPlatter from '@/app/assets/real/products/bloom-footed-platter.jpg';
import sunlitFootedPlatter from '@/app/assets/real/products/sunlit-footed-platter.jpg';
import midnightTropicsTrays from '@/app/assets/real/products/midnight-tropics-trays.jpg';
import scallopNestingBowls from '@/app/assets/real/products/scallop-nesting-bowls.jpg';
import vineServingSpoons from '@/app/assets/real/products/vine-serving-spoons.jpg';
import strataIceBucket from '@/app/assets/real/products/strata-ice-bucket.jpg';
import auraFootedBowl from '@/app/assets/real/products/aura-footed-bowl.jpg';
import wheelerDrinksCart from '@/app/assets/real/products/wheeler-drinks-cart.jpg';
import goldenWalnutBox from '@/app/assets/real/products/golden-walnut-box.jpg';
import festiveDryfruitBox from '@/app/assets/real/products/festive-dryfruit-box.jpg';
import sunflowerWallPlates from '@/app/assets/real/products/sunflower-wall-plates.jpg';
import marigoldOttoman from '@/app/assets/real/products/marigold-ottoman.jpg';
import wildflowerDrumPouf from '@/app/assets/real/products/wildflower-drum-pouf.jpg';
import botanicaStoolPair from '@/app/assets/real/products/botanica-stool-pair.jpg';
import wildflowerCushionSet from '@/app/assets/real/products/wildflower-cushion-set.jpg';

export interface Product {
  id: string;
  /** Named, never an SKU description. "The Alcove Bowl", not "Bowl Grey L". */
  name: string;
  /** Material and dimensions — specificity reads as expertise. */
  meta: string;
  price: number;
  src: StaticImageData;
  /** Transparent-background PNG, used on the carousel faces. */
  cutout?: StaticImageData;
  /** Short claims shown beside the price on a carousel card. */
  tags?: string[];
  alt: string;
  href: string;
  /** Rooms this object belongs in. Drives the §04b rails. */
  rooms: string[];
  /** Collections it sits under. Drives the §03 interleaves. */
  collections: string[];
  /** Materials it is made of. Drives the §02 masthead rail. */
  materials: string[];
}

/**
 * The catalogue.
 *
 * One list, tagged three ways, so a rail can be composed by room, by collection
 * or by material without duplicating a single product definition. When a real
 * catalogue API lands this file becomes its adapter.
 *
 * Every photograph below is our own studio and lifestyle work.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'mb-01', name: 'Sheesham & Copper Masala Box', meta: 'Sheesham wood, copper finish · 9 in',
    price: 1899, src: sheeshamCopperMasalaBox,
    alt: 'A round sheesham wood masala box with a hammered copper lid',
    href: '/collections/decor-accents', tags: ['Best seller'],
    rooms: ['kitchen'], collections: ['decor-accents'], materials: ['Copper', 'Sheesham wood'],
  },
  {
    id: 'mb-02', name: 'Meadow Masala Box', meta: 'Hand-painted steel · Brushed gold lid',
    price: 1299, src: meadowMasalaBox,
    alt: 'A round floral hand-painted steel masala box with a brushed gold lid',
    href: '/collections/decor-accents',
    rooms: ['kitchen'], collections: ['decor-accents'], materials: ['Steel'],
  },
  {
    id: 'lt-01', name: 'Nesting Pyramid Lanterns', meta: 'Stainless steel · Set of three',
    price: 3400, src: nestingPyramidLanterns,
    alt: 'Three nesting pyramid-shaped steel lanterns in graduating sizes',
    href: '/collections/lighting',
    rooms: ['balcony', 'living-room'], collections: ['lighting'], materials: ['Steel'],
  },
  {
    id: 'lt-02', name: 'Jali Candle Lanterns', meta: 'Pierced brass finish · Pair',
    price: 2600, src: jaliCandleLanterns, tags: ['New in'],
    alt: 'A pair of pierced brass candle lanterns with lit candles',
    href: '/collections/lighting',
    rooms: ['living-room', 'dining', 'office'], collections: ['lighting'], materials: ['Brass'],
  },
  {
    id: 'tr-01', name: 'Leaf Trio Serving Trays', meta: 'Hand-carved sheesham wood · Set of three',
    price: 2200, src: leafTrioTrays,
    alt: 'Three hand-carved leaf-shaped wooden serving trays in graduating sizes',
    href: '/collections/dining',
    rooms: ['dining', 'kitchen'], collections: ['dining', 'decor-accents'], materials: ['Sheesham wood'],
  },
  {
    id: 'tr-02', name: 'Palm Grove Serving Tray', meta: 'Hand-painted mango wood · Rectangular',
    price: 1650, src: palmGroveTray,
    alt: 'A rectangular mango wood tray hand-painted with a palm leaf design',
    href: '/collections/dining',
    rooms: ['dining'], collections: ['dining'], materials: ['Mango wood'],
  },
  {
    id: 'pl-01', name: 'Bloom Footed Platter', meta: 'Hand-painted wood · Footed',
    price: 1950, src: bloomFootedPlatter, tags: ['Best seller'],
    alt: 'A hand-painted floral footed wooden platter styled with fruit and cheese',
    href: '/collections/dining',
    rooms: ['dining', 'living-room'], collections: ['dining', 'decor-accents'], materials: ['Wood'],
  },
  {
    id: 'pl-02', name: 'Sunlit Footed Platter', meta: 'Hand-painted wood · Footed, 12 in',
    price: 1950, src: sunlitFootedPlatter,
    alt: 'A yellow striped hand-painted footed wooden platter with a lotus motif',
    href: '/collections/dining',
    rooms: ['dining'], collections: ['dining'], materials: ['Wood'],
  },
  {
    id: 'tr-03', name: 'Midnight Tropics Trays', meta: 'Hand-painted wood · Set of two',
    price: 2400, src: midnightTropicsTrays,
    alt: 'A pair of dark hand-painted wooden trays with a tropical bird motif',
    href: '/collections/dining',
    rooms: ['dining', 'living-room'], collections: ['dining', 'decor-accents'], materials: ['Wood'],
  },
  {
    id: 'bw-01', name: 'Scallop Nesting Bowls', meta: 'Hand-carved wood · Set of four',
    price: 2800, src: scallopNestingBowls,
    alt: 'A set of four hand-carved scallop-edged wooden nesting bowls',
    href: '/collections/dining',
    rooms: ['dining', 'kitchen'], collections: ['dining'], materials: ['Wood'],
  },
  {
    id: 'sp-01', name: 'Vine Serving Spoon Set', meta: 'Brass & steel · Set of four',
    price: 2100, src: vineServingSpoons,
    alt: 'Four serving spoons with steel heads and brass vine-shaped handles',
    href: '/collections/dining',
    rooms: ['dining', 'kitchen'], collections: ['dining', 'decor-accents'], materials: ['Brass', 'Steel'],
  },
  {
    id: 'ib-01', name: 'Strata Ice Bucket', meta: 'Stainless steel · With tongs',
    price: 2900, src: strataIceBucket,
    alt: 'A stainless steel ice bucket with a banded body and matching tongs',
    href: '/collections/decor-accents',
    rooms: ['dining', 'living-room'], collections: ['dining', 'decor-accents'], materials: ['Steel'],
  },
  {
    id: 'fb-01', name: 'Aura Footed Bowl', meta: 'Stainless steel · 10 in',
    price: 1800, src: auraFootedBowl,
    alt: 'A polished stainless steel footed bowl on a pedestal base',
    href: '/collections/decor-accents',
    rooms: ['dining', 'living-room'], collections: ['dining', 'decor-accents'], materials: ['Steel'],
  },
  {
    id: 'dc-01', name: 'Wheeler Drinks Cart', meta: 'Wrought iron · With glass set',
    price: 4200, src: wheelerDrinksCart,
    alt: 'A small wrought iron wheeled drinks cart set with glasses',
    href: '/collections/living-room',
    rooms: ['living-room', 'dining'], collections: ['living-room', 'dining'], materials: ['Iron'],
  },
  {
    id: 'bx-01', name: 'Golden Walnut Box', meta: 'Cast brass finish · Trinket box',
    price: 1500, src: goldenWalnutBox,
    alt: 'A walnut-shaped trinket box in a cast gold finish',
    href: '/collections/decor-accents',
    rooms: ['living-room', 'bedroom'], collections: ['decor-accents'], materials: ['Brass'],
  },
  {
    id: 'bx-02', name: 'Festive Dry Fruit Box', meta: 'Cast brass finish · Gifting box',
    price: 1800, src: festiveDryfruitBox, tags: ['Best deal'],
    alt: 'A set of walnut-shaped gold gift boxes filled with dry fruit and marigold',
    href: '/collections/decor-accents',
    rooms: ['living-room', 'dining'], collections: ['decor-accents'], materials: ['Brass'],
  },
  {
    id: 'wp-01', name: 'Sunflower Wall Plates', meta: 'Hammered brass · Set of three',
    price: 3100, src: sunflowerWallPlates, tags: ['Best seller'],
    alt: 'A set of three hammered brass wall plates with a floral border',
    href: '/collections/wall-decor',
    rooms: ['living-room', 'entryway'], collections: ['wall-decor'], materials: ['Brass'],
  },
  {
    id: 'ot-01', name: 'Marigold Ottoman', meta: 'Hand-embroidered velvet · Brass legs',
    price: 5200, src: marigoldOttoman,
    alt: 'A teal velvet ottoman hand-embroidered with a floral bouquet, on brass legs',
    href: '/collections/living-room',
    rooms: ['living-room', 'bedroom'], collections: ['living-room'], materials: ['Velvet', 'Brass'],
  },
  {
    id: 'ot-02', name: 'Wildflower Drum Pouf', meta: 'Hand-embroidered velvet · Large',
    price: 6400, src: wildflowerDrumPouf, tags: ['Made to order'],
    alt: 'A large drum-shaped pouf hand-embroidered with a multicoloured wildflower bouquet',
    href: '/collections/living-room',
    rooms: ['living-room'], collections: ['living-room'], materials: ['Velvet'],
  },
  {
    id: 'ot-03', name: 'Botanica Stool Pair', meta: 'Hand-embroidered velvet · Set of two',
    price: 6800, src: botanicaStoolPair,
    alt: 'A pair of hand-embroidered floral velvet stools on gold hairpin legs',
    href: '/collections/living-room',
    rooms: ['living-room', 'bedroom'], collections: ['living-room'], materials: ['Velvet', 'Brass'],
  },
  {
    id: 'cs-01', name: 'Wildflower Cushion Set', meta: 'Hand-embroidered cotton · Set of five',
    price: 3400, src: wildflowerCushionSet,
    alt: 'A set of hand-embroidered floral cushions with pom-pom trim on a sofa',
    href: '/collections/living-room',
    rooms: ['living-room', 'bedroom'], collections: ['living-room'], materials: ['Cotton'],
  },
];

export const byRoom = (room: string) => PRODUCTS.filter((p) => p.rooms.includes(room));
export const byCollection = (collection: string) =>
  PRODUCTS.filter((p) => p.collections.includes(collection));
export const byMaterial = (material: string) =>
  PRODUCTS.filter((p) => p.materials.includes(material));

/** Deterministic pick so server and client never disagree. */
export const pick = (list: Product[], count: number, offset = 0) =>
  Array.from({ length: Math.min(count, list.length) }, (_, i) => list[(offset + i) % list.length]);
