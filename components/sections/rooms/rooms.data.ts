import type { StaticImageData } from 'next/image';
import livingRoom from '@/app/assets/real/hero/hero_living_room.jpg';
import bedroom from '@/app/assets/real/rooms/bedroom.jpg';
import dining from '@/app/assets/real/rooms/dining.jpg';
import kitchen from '@/app/assets/real/rooms/kitchen.jpg';
import office from '@/app/assets/real/rooms/office.jpg';
import balcony from '@/app/assets/real/rooms/balcony.jpg';
import entryway from '@/app/assets/real/rooms/entryway.jpg';

export interface RoomStage {
  id: string;
  name: string;
  src: StaticImageData;
  alt: string;
  /** Room, city, styling credit — set beneath the stage. */
  caption: string;
  href: string;
  position: string;
}

/**
 * §04 — seven rooms.
 *
 * Each stage is our own studio or lifestyle photography — a piece from the
 * catalogue shown the way it actually lives in a room, rather than a
 * generic interior stock shot.
 */
export const ROOMS: RoomStage[] = [
  {
    id: 'living-room',
    name: 'Living Room',
    src: livingRoom,
    alt: 'A velvet sofa styled with hand-embroidered floral cushions',
    caption: 'Styled with the Wildflower Cushion Set',
    href: '/rooms/living-room',
    position: 'center 40%',
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    src: bedroom,
    alt: 'Hand-embroidered floral cushions on a wooden bench',
    caption: 'Styled with the Wildflower Cushion Set',
    href: '/rooms/bedroom',
    position: 'center 45%',
  },
  {
    id: 'dining',
    name: 'Dining',
    src: dining,
    alt: 'A hand-painted palm leaf tray styled on a walnut console',
    caption: 'The Palm Grove Serving Tray',
    href: '/rooms/dining',
    position: 'center 45%',
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    src: kitchen,
    alt: 'A sheesham wood masala box with a hammered copper lid',
    caption: 'The Sheesham & Copper Masala Box',
    href: '/rooms/kitchen',
    position: 'center 45%',
  },
  {
    id: 'office',
    name: 'Office',
    src: office,
    alt: 'A pair of pierced brass candle lanterns lit at dusk',
    caption: 'The Jali Candle Lanterns',
    href: '/rooms/office',
    position: 'center 42%',
  },
  {
    id: 'balcony',
    name: 'Balcony',
    src: balcony,
    alt: 'A close view of a hand-embroidered velvet ottoman on a jute rug',
    caption: 'The Marigold Ottoman',
    href: '/rooms/balcony',
    position: 'center 40%',
  },
  {
    id: 'entryway',
    name: 'Entryway',
    src: entryway,
    alt: 'A set of three hammered brass wall plates',
    caption: 'The Sunflower Wall Plates',
    href: '/rooms/entryway',
    position: 'center 42%',
  },
];
