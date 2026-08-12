export type MoodboardKind =
  | 'product'
  | 'collection'
  | 'room'
  | 'style'
  | 'edit'
  | 'transformation'
  | 'journal'
  | 'home';

export interface MoodboardItem {
  id: string;
  kind: MoodboardKind;
  name: string;
  /** Material, dimensions, or a place — whatever the caption line carries. */
  meta?: string;
  /** Rupees, integer. Absent for non-purchasable saves. */
  price?: number;
  image: string;
  href: string;
  /** When several objects are saved as one gesture (a room, an edit). */
  groupLabel?: string;
}
