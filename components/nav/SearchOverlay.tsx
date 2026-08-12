'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useScrollLock } from '@/components/providers/SmoothScrollProvider';
import { cn } from '@/lib/utils/cn';

const TRENDING = [
  'Stoneware vases',
  'Arched mirrors',
  'Brass floor lamps',
  'Housewarming gifts',
  'Japandi',
  'Balcony',
];

/**
 * Search — §2.2.
 *
 * A full-screen editorial overlay, opening through the aperture, designed to
 * the same standard as any section. Search was missing from v1.0 of the
 * architecture and that was a straightforward revenue error for a catalogue
 * business.
 *
 * This is the shell: the input, the trending index and the empty state are
 * final. Results bind to the catalogue when the product API lands.
 */
export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [query, setQuery] = useState('');

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    if (!term) return;
    onClose();
    router.push(`/search?q=${encodeURIComponent(term)}`);
  };

  useScrollLock(open);

  useEffect(() => {
    if (!open) return;

    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 420);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <div
      role={open ? 'dialog' : undefined}
      aria-modal={open || undefined}
      aria-hidden={!open || undefined}
      inert={!open}
      aria-label="Search"
      className={cn(
        'aperture fixed inset-0 z-[160] flex flex-col bg-ink',
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      )}
      data-aperture={open ? 'open' : 'closed'}
      style={
        {
          '--ap-duration': '760ms',
          transition: `--ap-inset 760ms var(--ease-aperture), --ap-radius 760ms var(--ease-aperture), opacity 500ms var(${
            open ? '--ease-aperture' : '--ease-aperture-reverse'
          })`,
        } as React.CSSProperties
      }
    >
      <div className="flex h-[68px] items-center justify-end px-[var(--spacing-margin)] sm:h-[76px]">
        <button
          type="button"
          onClick={onClose}
          className="font-sans text-micro font-medium uppercase tracking-[0.18em] text-sage transition-colors duration-300 hover:text-mist"
        >
          Close
        </button>
      </div>

      <div className="mx-auto w-full max-w-[1680px] px-[var(--spacing-margin)] pt-[6vh]">
        {/*
          A real <form>, so Enter submits — an input alone does nothing on
          Return, and on a phone keyboard there was no way to submit at all.
          `inputMode="search"` labels the virtual key "Search"; the button beside
          it gives thumbs something to hit either way.
        */}
        <form onSubmit={submit} className="flex items-end gap-4 sm:gap-6">
          <div className="min-w-0 flex-1">
            <label htmlFor="site-search" className="sr-only">
              Search Maavi Decor
            </label>
            <input
              ref={inputRef}
              id="site-search"
              type="search"
              inputMode="search"
              enterKeyHint="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="What are you looking for?"
              autoComplete="off"
              className="w-full border-0 border-b border-sage/30 bg-transparent pb-5 font-display text-[clamp(1.5rem,6vw,3.5rem)] font-light leading-none text-mist placeholder:text-mist/25 focus:border-sage focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={!query.trim()}
            data-cursor="link"
            className="mb-3 shrink-0 rounded-lg border border-sage/35 px-5 py-3 font-sans text-micro font-medium uppercase tracking-[0.18em] text-mist transition-colors duration-300 ease-ui hover:border-sage hover:bg-mist hover:text-ink disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-mist sm:px-7"
          >
            Search
          </button>
        </form>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16">
          <div>
            <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/60">
              Trending
            </span>
            <ul className="mt-5">
              {TRENDING.map((term) => (
                <li key={term} className="border-b border-sage/12 last:border-b-0">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      router.push(`/search?q=${encodeURIComponent(term)}`);
                    }}
                    className="block w-full py-3 text-left font-display text-[1.25rem] font-light text-mist/80 transition-colors duration-300 hover:text-mist"
                  >
                    {term}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/60">
              Or begin with a room
            </span>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              {['Living Room', 'Bedroom', 'Dining', 'Kitchen', 'Office', 'Balcony', 'Entryway'].map(
                (room) => (
                  <li key={room}>
                    <Link
                      href="#where-do-you-begin"
                      onClick={onClose}
                      className="font-sans text-[0.8125rem] font-light tracking-[0.02em] text-mist/70 transition-colors duration-300 hover:text-mist"
                    >
                      {room}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
