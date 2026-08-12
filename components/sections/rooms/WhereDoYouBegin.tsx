'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Section } from '@/components/system/Section';
import { Aperture } from '@/components/system/Aperture';
import { SaveControl } from '@/components/moodboard/SaveControl';
import { Eyebrow, Hairline } from '@/components/system/editorial';
import { cn } from '@/lib/utils/cn';
import { ROOMS } from './rooms.data';

/**
 * §04 · WHERE DO YOU BEGIN
 *
 * The first genuinely interactive moment, and deliberately the calmest one on
 * the page: a 700ms cross-dissolve with ZERO movement. The eye does the work,
 * not the interface. Anything that slides or scales here would turn a decision
 * into a demo.
 *
 * Mobile is the primary design: image on top, a horizontal snap strip of room
 * names below, tap to change. Desktop inherits it as a locked stage with the
 * index in the left third. Delete the desktop enhancement and the section is
 * still complete — that is the §1.6 test.
 */
export function WhereDoYouBegin() {
  const [active, setActive] = useState(0);
  const room = ROOMS[active];

  return (
    <Section index="04" id="where-do-you-begin" ground="ink" label="Shop by room" bleed>
      <div className="mx-auto w-full max-w-[1680px] px-[var(--spacing-margin)] pb-[clamp(1.5rem,4vh,2.5rem)] pt-[clamp(4rem,11vh,7rem)]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <Eyebrow index="04">Where do you begin</Eyebrow>
          <span className="numeric font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/50">
            {String(ROOMS.length).padStart(2, '0')} rooms
          </span>
        </div>
        <Hairline className="mt-4" />
      </div>

      <div className="lg:grid lg:h-[78svh] lg:min-h-[520px] lg:grid-cols-12">
        {/* ── The index. Left third on desktop, snap strip on mobile. ── */}
        <div className="order-2 lg:order-1 lg:col-span-4 lg:flex lg:flex-col lg:justify-center lg:pl-[var(--spacing-margin)] lg:pr-8">
          {/* No data-lenis-prevent: on a horizontal scroller it makes Lenis
              ignore wheel events over the element, which kills vertical page
              scrolling wherever the pointer happens to rest. */}
          <ul className="rail flex snap-x snap-mandatory gap-6 scroll-px-[var(--spacing-margin)] overflow-x-auto px-[var(--spacing-margin)] py-6 lg:block lg:overflow-visible lg:px-0 lg:py-0">
            {ROOMS.map((item, i) => (
              <li key={item.id} className="shrink-0 snap-start lg:shrink">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onPointerEnter={() => {
                    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                      setActive(i);
                    }
                  }}
                  aria-current={i === active}
                  data-cursor="link"
                  className={cn(
                    'block whitespace-nowrap font-display font-light leading-none transition-opacity duration-700 ease-editorial',
                    'text-[1.5rem] lg:py-[clamp(0.35rem,1.1vh,0.7rem)] lg:text-[clamp(1.5rem,2.3vw,2.5rem)]',
                    i === active ? 'text-mist opacity-100' : 'text-mist opacity-35 hover:opacity-70'
                  )}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-6 hidden items-center gap-8 lg:flex">
            <Link
              href={room.href}
              data-cursor="link"
              className="group relative inline-block font-sans text-micro font-medium uppercase tracking-[0.18em] text-mist"
            >
              Shop this room
              <span className="absolute -bottom-1.5 left-0 block h-px w-full origin-left bg-sage transition-transform duration-500 ease-ui group-hover:scale-x-0" />
            </Link>
            <SaveControl
              item={{
                id: `room:${room.id}`,
                kind: 'room',
                name: room.name,
                meta: room.caption,
                image: room.src.src,
                href: room.href,
              }}
              label="Save this room"
              savedLabel="Room saved"
            />
          </div>
        </div>

        {/* ── The stage. Full-bleed to the viewport edge on desktop. ── */}
        <div className="order-1 lg:order-2 lg:col-span-8">
          <Aperture className="block h-[55svh] min-h-[300px] w-full overflow-hidden lg:h-full">
            {ROOMS.map((item, i) => (
              <Image
                key={item.id}
                src={item.src}
                alt={i === active ? item.alt : ''}
                aria-hidden={i !== active}
                fill
                placeholder="blur"
                quality={78}
                priority={i === 0}
                sizes="(min-width: 1024px) 67vw, 100vw"
                style={{ objectPosition: item.position }}
                className={cn(
                  'object-cover transition-opacity duration-700 ease-editorial',
                  i === active ? 'opacity-100' : 'opacity-0'
                )}
              />
            ))}
          </Aperture>

          <div className="flex items-baseline justify-between gap-4 px-[var(--spacing-margin)] pt-3 lg:px-8">
            <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/70">
              {room.caption}
            </span>
            <span className="numeric font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/45">
              {String(active + 1).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Mobile actions sit under the strip so the thumb reaches them last. */}
      <div className="mt-6 flex items-center gap-8 px-[var(--spacing-margin)] pb-[clamp(3rem,8vh,5rem)] lg:hidden">
        <Link
          href={room.href}
          className="group relative inline-block font-sans text-micro font-medium uppercase tracking-[0.18em] text-mist"
        >
          Shop this room
          <span className="absolute -bottom-1.5 left-0 block h-px w-full origin-left bg-sage transition-transform duration-500 ease-ui group-hover:scale-x-0" />
        </Link>
        <SaveControl
          item={{
            id: `room:${room.id}`,
            kind: 'room',
            name: room.name,
            meta: room.caption,
            image: room.src.src,
            href: room.href,
          }}
          label="Save this room"
          savedLabel="Room saved"
        />
      </div>
    </Section>
  );
}
