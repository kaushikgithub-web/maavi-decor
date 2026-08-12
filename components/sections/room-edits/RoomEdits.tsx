'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Section } from '@/components/system/Section';
import { ProductRail } from '@/components/commerce/ProductRail';
import { Eyebrow, Hairline } from '@/components/system/editorial';
import { cn } from '@/lib/utils/cn';
import { byRoom } from '@/lib/products';

const ROOMS = [
  {
    id: 'living-room',
    room: 'Living Room',
    note: 'For the surfaces everyone walks past and nobody really looks at.',
    href: '/rooms/living-room',
  },
  {
    id: 'bedroom',
    room: 'Bedroom',
    note: 'Very little, chosen carefully, on the two surfaces you see last at night.',
    href: '/rooms/bedroom',
  },
  {
    id: 'dining',
    room: 'Dining',
    note: 'Everything that stays on the table between meals.',
    href: '/rooms/dining',
  },
  {
    id: 'kitchen',
    room: 'Kitchen',
    note: 'The counter, dressed. Everything here earns the space it takes.',
    href: '/rooms/kitchen',
  },
];

/**
 * §04b · THE ROOM EDITS
 *
 * Four rails, one per room, placed directly after the room selector so the
 * visitor who has just chosen a room can see what actually goes in it.
 */
export function RoomEdits() {
  const [active, setActive] = useState(0);
  const edit = ROOMS[active];
  const products = byRoom(edit.id);

  return (
    <Section index="04" id="room-edits" ground="pine" label="Shop the rooms" bleed>
      <div className="mx-auto w-full max-w-[1680px] px-[var(--spacing-margin)] pb-[clamp(1.5rem,4vh,2.5rem)] pt-[clamp(4rem,11vh,7rem)]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <Eyebrow index="04">What goes in it</Eyebrow>
          <Link
            href={edit.href}
            data-cursor="link"
            className="group relative hidden font-sans text-micro font-medium uppercase tracking-[0.18em] text-sage transition-colors duration-500 hover:text-mist sm:block"
          >
            All {edit.room.toLowerCase()}
            <span className="absolute -bottom-1.5 left-0 block h-px w-full origin-left bg-current transition-transform duration-500 ease-ui group-hover:scale-x-0" />
          </Link>
        </div>
        <Hairline className="mt-4" />

        {/* Room tabs. Typographic, on a hairline — never pills, never buttons. */}
        <div className="rail mt-6 flex snap-x snap-mandatory gap-8 overflow-x-auto sm:gap-10">
          {ROOMS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(i)}
              aria-current={i === active}
              data-cursor="link"
              className={cn(
                'shrink-0 snap-start whitespace-nowrap pb-3 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-light leading-none transition-opacity duration-500 ease-editorial',
                i === active ? 'text-mist opacity-100' : 'text-mist opacity-35 hover:opacity-70'
              )}
            >
              {item.room}
              <span
                className={cn(
                  'mt-3 block h-px w-full origin-left bg-sage transition-transform duration-500 ease-ui',
                  i === active ? 'scale-x-100' : 'scale-x-0'
                )}
              />
            </button>
          ))}
        </div>

        <p className="mt-5 max-w-[46ch] font-sans text-[0.9375rem] font-light leading-relaxed text-mist/60">
          {edit.note}
        </p>
      </div>

      <ProductRail
        key={edit.id}
        products={products}
        label={`${edit.room} edit`}
        className="pb-[clamp(3rem,8vh,5rem)]"
      />

      <div className="mx-auto w-full max-w-[1680px] px-[var(--spacing-margin)] pb-[clamp(3rem,8vh,5rem)] sm:hidden">
        <Link
          href={edit.href}
          className="font-sans text-micro font-medium uppercase tracking-[0.18em] text-sage"
        >
          All {edit.room.toLowerCase()} →
        </Link>
      </div>
    </Section>
  );
}
