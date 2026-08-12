'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Eyebrow, Hairline } from '@/components/system/editorial';
import { Aperture } from '@/components/system/Aperture';
import { useMoodboard } from '@/lib/moodboard/MoodboardProvider';

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * The full board — §1.4.
 *
 * The drawer is for checking; this is for working. Composed as a board rather
 * than listed as a cart: an uneven masonry so the saved things sit next to each
 * other the way they would in a room, and you can see whether they belong
 * together. This is the surface designers keep open.
 */
export function MoodboardPage() {
  const { items, remove, clear, hydrated } = useMoodboard();
  const total = items.reduce((sum, item) => sum + (item.price ?? 0), 0);

  return (
    <main id="main" className="grain relative min-h-screen bg-ink">
      <div className="mx-auto w-full max-w-[1680px] px-[var(--spacing-margin)] pb-[clamp(5rem,14vh,9rem)] pt-[clamp(9rem,20vh,13rem)]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <Eyebrow index="—">Your moodboard</Eyebrow>
          <span className="numeric font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/50">
            {String(items.length).padStart(2, '0')} saved
            {total > 0 && <span className="ml-4">{rupees.format(total)}</span>}
          </span>
        </div>
        <Hairline className="mt-4" />

        {!hydrated ? (
          <div className="mt-16 h-[40vh] w-full" aria-hidden />
        ) : items.length === 0 ? (
          <div className="mt-[clamp(3rem,10vh,6rem)] max-w-[46ch]">
            <h1 className="font-display text-statement font-light text-mist">
              An empty board is still a board.
            </h1>
            <p className="mt-6 font-sans text-lede font-light text-mist/72">
              Open any image on the site and save what you like. Nothing needs an account —
              your board keeps itself on this device for as long as you need it.
            </p>
            <Link
              href="/"
              data-cursor="link"
              className="group relative mt-10 inline-block font-sans text-micro font-medium uppercase tracking-[0.18em] text-mist"
            >
              Start looking
              <span className="absolute -bottom-1.5 left-0 block h-px w-full origin-left bg-sage transition-transform duration-500 ease-ui group-hover:scale-x-0" />
            </Link>
          </div>
        ) : (
          <>
            <ul className="mt-[clamp(2rem,6vh,3.5rem)] grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
              {items.map((item, i) => (
                <li key={item.id} className={i % 5 === 0 ? 'lg:row-span-2' : undefined}>
                  <Aperture
                    className={i % 5 === 0 ? 'block aspect-[3/4] lg:aspect-[3/5]' : 'block aspect-[4/5]'}
                  >
                    <Link href={item.href} data-cursor="media" className="relative block h-full w-full">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(min-width: 1024px) 24vw, 50vw"
                        quality={78}
                        className="object-cover"
                      />
                    </Link>
                  </Aperture>

                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <span className="min-w-0">
                      <Link
                        href={item.href}
                        className="block truncate font-display text-[1.0625rem] font-light leading-none text-mist"
                      >
                        {item.name}
                      </Link>
                      {item.meta && (
                        <span className="mt-2 block font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/60">
                          {item.meta}
                        </span>
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => remove(item.id)}
                      className="shrink-0 font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/45 transition-colors duration-300 hover:text-mist"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-[clamp(3rem,9vh,5rem)]">
              <Hairline />
              <div className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-4">
                <button
                  type="button"
                  onClick={clear}
                  className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/50 transition-colors duration-300 hover:text-mist"
                >
                  Clear board
                </button>
                <Link
                  href="/studio"
                  className="font-sans text-micro font-medium uppercase tracking-[0.18em] text-sage transition-colors duration-300 hover:text-mist"
                >
                  Export as PDF — trade accounts
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
