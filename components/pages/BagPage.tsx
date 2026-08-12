'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { BagMark } from '@/components/ui/BagMark';
import { Eyebrow, Hairline } from '@/components/system/editorial';
import { useMoodboard } from '@/lib/moodboard/MoodboardProvider';

/**
 * The bag.
 *
 * Empty for now — the cart binds when the catalogue API lands. What matters is
 * that the empty state is designed: it is the state most visitors will actually
 * see, and it is the one place a shop usually stops trying.
 *
 * The mark redraws every twelve seconds while the bag is empty. That is the one
 * deliberate exception to "nothing moves while idle", and it is confined to
 * this page because an empty bag needs a heartbeat.
 */
export function BagPage() {
  const { count, setOpen } = useMoodboard();
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setBeat((n) => n + 1), 12000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <main id="main" className="grain relative min-h-screen bg-ink">
      <div className="mx-auto w-full max-w-[1680px] px-[var(--spacing-margin)] pb-[clamp(5rem,14vh,9rem)] pt-[clamp(9rem,20vh,13rem)]">
        <div className="grid grid-cols-12">
          <div className="col-span-12 lg:col-span-8 lg:col-start-3">
            <div className="flex items-center gap-4">
              <span className="text-sage">
                <BagMark size={22} trigger={beat} />
              </span>
              <Eyebrow index="—">Your bag</Eyebrow>
            </div>

            <h1 className="mt-[clamp(1.5rem,5vh,3rem)] font-display text-statement font-light text-mist">
              Nothing in it yet.
            </h1>

            <p className="mt-[clamp(1.25rem,4vh,2rem)] max-w-[50ch] font-sans text-lede font-light text-mist/72">
              Take your time. Most people save a room’s worth of things before they buy
              anything at all — that is what the Moodboard is for, and it keeps itself
              without an account.
            </p>

            <Hairline className="mt-[clamp(2.5rem,7vh,4rem)]" />

            <div className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-4">
              <button
                type="button"
                onClick={() => setOpen(true)}
                data-cursor="link"
                className="group relative inline-block font-sans text-micro font-medium uppercase tracking-[0.18em] text-mist"
              >
                Open your moodboard
                <span className="numeric ml-3 text-sage">{String(count).padStart(2, '0')}</span>
                <span className="absolute -bottom-1.5 left-0 block h-px w-full origin-left bg-sage transition-transform duration-500 ease-ui group-hover:scale-x-0" />
              </button>

              <Link
                href="/collections"
                data-cursor="link"
                className="group relative inline-block font-sans text-micro font-medium uppercase tracking-[0.18em] text-sage transition-colors duration-500 hover:text-mist"
              >
                Browse collections
                <span className="absolute -bottom-1.5 left-0 block h-px w-full origin-left bg-current transition-transform duration-500 ease-ui group-hover:scale-x-0" />
              </Link>
            </div>

            <p className="mt-[clamp(3rem,9vh,5rem)] font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/50">
              Free delivery over ₹4,999 · 7-day returns · COD available
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
