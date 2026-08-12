/**
 * The slug registry.
 *
 * One source of truth for every route the homepage links to, so a link can
 * never point at a page that does not exist. When a real catalogue API lands
 * this file becomes its adapter; until then it is the catalogue.
 */

export interface Entry {
  slug: string;
  title: string;
  lede: string;
}

export const COLLECTION_ENTRIES: Entry[] = [
  {
    slug: 'living-room',
    title: 'The Living Room',
    lede: 'For the room everyone ends up in. Seating, low tables, textiles and the objects that sit on them.',
  },
  {
    slug: 'bedroom',
    title: 'The Bedroom',
    lede: 'Quiet, and kept that way. Linen, low light, and surfaces that hold very little.',
  },
  {
    slug: 'dining',
    title: 'Dining',
    lede: 'Set for eight, or for Tuesday. Stoneware, brass, linen and the centrepiece that survives both.',
  },
  {
    slug: 'wall-decor',
    title: 'Wall Decor',
    lede: 'The last thing you hang and the first thing they see. Art, relief, frames and mirrors.',
  },
  {
    slug: 'lighting',
    title: 'Lighting',
    lede: 'Everything changes after six. Pendants, floor lamps and table lamps in brass and linen.',
  },
  {
    slug: 'decor-accents',
    title: 'Decor Accents',
    lede: 'Small things, chosen slowly. Trays, vessels, sculpture and the objects with no use at all.',
  },
  {
    slug: 'ceramics',
    title: 'Ceramics',
    lede: 'Thrown, glazed and fired twice. The category the studio began with.',
  },
  {
    slug: 'mirrors',
    title: 'Mirrors',
    lede: 'A mirror is a window you install yourself. Arched, round, full-length and organic.',
  },
];

export const ROOM_ENTRIES: Entry[] = [
  { slug: 'living-room', title: 'The Living Room', lede: 'Everything for the room everyone ends up in.' },
  { slug: 'bedroom', title: 'The Bedroom', lede: 'Everything for the quietest room in the house.' },
  { slug: 'dining', title: 'Dining', lede: 'Everything for the table, and for the evening around it.' },
  { slug: 'kitchen', title: 'The Kitchen', lede: 'Ceramics, boards, bowls and the accessories that earn their counter space.' },
  { slug: 'office', title: 'The Office', lede: 'For the room you work in, styled so you want to be in it.' },
  { slug: 'balcony', title: 'The Balcony', lede: 'Where an Indian apartment actually lives. Planters, seating and evening light.' },
  { slug: 'entryway', title: 'The Entryway', lede: 'The threshold. Consoles, mirrors, trays and the first thing anyone sees.' },
];

export const STYLE_ENTRIES: Entry[] = [
  { slug: 'modern', title: 'Modern', lede: 'Soft, sculptural, quiet. Curved forms and unbroken surfaces.' },
  { slug: 'minimal', title: 'Minimal', lede: 'One thing only. What is left after everything else has gone.' },
  { slug: 'japandi', title: 'Japandi', lede: 'Low, warm, restrained. Japanese proportion, Scandinavian material.' },
  { slug: 'luxury', title: 'Luxury', lede: 'Velvet, brass and shadow. Depth before brightness.' },
  { slug: 'classic', title: 'Classic', lede: 'Carved, candlelit and deep. Forms that have already outlasted a century.' },
  { slug: 'contemporary', title: 'Contemporary', lede: 'Graphic, matte and spare. Edges kept honest.' },
  { slug: 'earthy', title: 'Earthy', lede: 'Clay, grain and hand. Everything with a maker attached to it.' },
];

export function findEntry(entries: Entry[], slug: string) {
  return entries.find((entry) => entry.slug === slug);
}
