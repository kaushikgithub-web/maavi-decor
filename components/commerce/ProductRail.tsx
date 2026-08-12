'use client';

import { useRef } from 'react';
import { MorphicCard } from './MorphicCard';
import { cn } from '@/lib/utils/cn';
import type { Product } from '@/lib/products';

/**
 * The horizontal rail.
 *
 * Native `overflow-x: auto` with scroll-snap. Not pinned, not a carousel, no
 * JavaScript in the scroll path — native momentum on touch beats anything we
 * could simulate, and it never takes the vertical scroll away from the reader.
 *
 * NOTE — no `data-lenis-prevent` here, deliberately. Putting it on a
 * horizontal scroller tells Lenis to ignore wheel events over the whole rail,
 * which kills VERTICAL page scrolling the moment the pointer is over it. That
 * was the "scrolling breaks on this section" bug. Lenis handles the vertical
 * axis; the browser handles the horizontal one; neither needs to be told.
 *
 * `scroll-px` matters as much as `px`: with `snap-mandatory` the browser snaps
 * the first item to the snap-port edge and scrolls straight past the padding,
 * so the rail would otherwise open one page-margin off the grid.
 */
export function ProductRail({
  products,
  label,
  className,
  bleed = true,
}: {
  products: Product[];
  label: string;
  className?: string;
  bleed?: boolean;
}) {
  const railRef = useRef<HTMLUListElement>(null);

  const nudge = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>('li');
    const step = card ? card.offsetWidth + 20 : rail.clientWidth * 0.8;
    rail.scrollBy({ left: step * direction, behavior: 'smooth' });
  };

  return (
    <div className={cn('relative', className)}>
      <ul
        ref={railRef}
        aria-label={label}
        className={cn(
          'rail flex snap-x snap-mandatory gap-4 overflow-x-auto sm:gap-5 lg:gap-6',
          bleed
            ? 'scroll-px-[var(--spacing-margin)] px-[var(--spacing-margin)]'
            : 'scroll-px-0 px-0'
        )}
      >
        {products.map((product, i) => (
          <li
            key={product.id}
            className="w-[54vw] shrink-0 snap-start sm:w-[32vw] lg:w-[20vw] xl:w-[16vw]"
          >
            <MorphicCard
              product={product}
              delay={i * 70}
              sizes="(min-width: 1280px) 16vw, (min-width: 1024px) 20vw, (min-width: 640px) 32vw, 54vw"
            />
          </li>
        ))}
      </ul>

      {/* Desktop affordance only. Touch has momentum and does not need arrows. */}
      <div
        className={cn(
          'pointer-events-none absolute inset-x-0 top-[26%] hidden justify-between lg:flex',
          bleed ? 'px-[calc(var(--spacing-margin)/2)]' : '-mx-5 px-0'
        )}
      >
        <RailArrow direction={-1} onClick={() => nudge(-1)} />
        <RailArrow direction={1} onClick={() => nudge(1)} />
      </div>
    </div>
  );
}

function RailArrow({ direction, onClick }: { direction: 1 | -1; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 1 ? 'Next products' : 'Previous products'}
      data-cursor="link"
      className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-lg border border-sage/25 bg-ink/60 text-mist transition-colors duration-300 ease-ui hover:border-sage hover:bg-ink/85"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
        <path
          d={direction === 1 ? 'M5 2.5 9.5 7 5 11.5' : 'M9 2.5 4.5 7 9 11.5'}
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="square"
        />
      </svg>
    </button>
  );
}
