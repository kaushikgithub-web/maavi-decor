export interface StatementWord {
  text: string;
  italic?: boolean;
}

/**
 * §02 copy.
 *
 * The statement is stored word by word because the motion resolves it word by
 * word — the data shape and the animation are the same idea. Line breaks are
 * hand-set art direction, not text wrapping.
 */
export const DEHLEEZ = {
  eyebrow: 'On making a home',
  statement: [
    [{ text: 'A house is finished' }, { text: 'the day' }],
    [{ text: 'you move in.' }],
    [{ text: 'A home', italic: true }, { text: 'takes longer.' }],
  ] as StatementWord[][],
  body: [
    'Every piece here is hand-worked — embroidered, hammered or carved by someone whose name we know, not stamped out on a line.',
    'Everything is chosen for how it lives in an Indian home — how brass warms as the evening comes in, how velvet catches lamplight, how a hand-painted platter looks better a little used.',
  ],
  link: { label: 'Our story', href: '/story' },
  /**
   * The materials index.
   *
   * §02 carries no photography by design, which left the screen reading empty
   * rather than restrained. This fills it the way a magazine would — with a
   * masthead of the materials the brand actually works in. It states the Indian
   * identity through substance rather than ornament (§1.2), and it costs
   * nothing to load.
   */
  materialsLabel: 'What we work in',
  materials: [
    { name: 'Brass', place: 'Moradabad' },
    { name: 'Sheesham wood', place: 'Jodhpur' },
    { name: 'Hand-embroidered velvet', place: 'Barmer' },
    { name: 'Copper', place: 'Bhopal' },
    { name: 'Stainless steel', place: 'Wazirpur' },
    { name: 'Hand-painted wood', place: 'Udaipur' },
  ],
} as const;
