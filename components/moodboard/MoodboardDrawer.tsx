'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useMoodboard } from '@/lib/moodboard/MoodboardProvider';
import { useScrollLock } from '@/components/providers/SmoothScrollProvider';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * The board — §1.4.
 *
 * Opens through the aperture from the right. Items sit on hairlines and are
 * composed as a board, not listed as a cart: image first, name second, price
 * last and quiet. A cart totals things up; a board holds them next to each
 * other so you can see whether they belong together.
 */
export function MoodboardDrawer() {
  const { items, open, setOpen, remove, clear } = useMoodboard();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  /**
   * The aperture is an OPENING gesture. Running it backwards on close made the
   * panel collapse to a slit and vanish, which read as a snap rather than a
   * dismissal. Once opened it stays open; the panel then simply slides out.
   */
  const [hasOpened, setHasOpened] = useState(false);
  useScrollLock(open);

  useEffect(() => {
    if (open) setHasOpened(true);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
      if (event.key !== 'Tab') return;

      // Focus trap — a modal surface must not leak focus to the page behind it.
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  const total = items.reduce((sum, item) => sum + (item.price ?? 0), 0);

  return (
    <>
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={cn(
          'fixed inset-0 z-[140] bg-ink/70 transition-opacity duration-500 ease-editorial',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        )}
      />

      <div
        ref={panelRef}
        role={open ? 'dialog' : undefined}
        aria-modal={open || undefined}
        aria-hidden={!open || undefined}
        inert={!open}
        aria-label="Your moodboard"
        className={cn(
          'aperture fixed inset-y-0 right-0 z-[150] flex w-full max-w-[26rem] flex-col bg-pine',
          open ? 'translate-x-0' : 'pointer-events-none translate-x-full'
        )}
        data-aperture={hasOpened ? 'open' : 'closed'}
        /* Declared inline: the `aperture` utility's `transition` shorthand
           resets transition-property, so a Tailwind transition class on the
           same element silently stops working. */
        style={
          {
            '--ap-duration': '620ms',
            transition: `--ap-inset 620ms var(--ease-aperture), --ap-radius 620ms var(--ease-aperture), transform 620ms var(${
              open ? '--ease-aperture' : '--ease-aperture-reverse'
            })`,
          } as React.CSSProperties
        }
      >
        <header className="flex items-baseline justify-between gap-4 px-6 pb-5 pt-8 sm:px-8">
          <span className="font-sans text-label font-medium uppercase text-sage">
            Moodboard
            <span className="numeric ml-3 text-sage/50">
              {String(items.length).padStart(2, '0')}
            </span>
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="font-sans text-micro font-medium uppercase text-sage/70 transition-colors duration-300 hover:text-mist"
          >
            Close
          </button>
        </header>

        <span className="hairline mx-6 block h-px sm:mx-8" />

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col justify-center px-6 sm:px-8">
            <p className="font-display text-[1.5rem] font-light leading-tight text-mist">
              Nothing saved yet.
            </p>
            <p className="mt-3 max-w-[34ch] font-sans text-[0.875rem] font-light leading-relaxed text-mist/60">
              Open any image and save what you like. Your board keeps itself, on this
              device, for as long as you need it.
            </p>
          </div>
        ) : (
          <ul className="flex-1 overflow-y-auto px-6 sm:px-8">
            {items.map((item) => (
              <li key={item.id} className="border-b border-sage/15 py-5 last:border-b-0">
                <div className="flex gap-4">
                  <Link
                    href={item.href}
                    className="relative block h-[88px] w-[70px] shrink-0 overflow-hidden bg-moss"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="70px"
                      quality={70}
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link
                      href={item.href}
                      className="font-display text-[1.0625rem] font-light leading-none text-mist"
                    >
                      {item.name}
                    </Link>
                    {item.meta && (
                      <span className="mt-2 font-sans text-micro font-medium uppercase text-sage/60">
                        {item.meta}
                      </span>
                    )}
                    <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                      {/* The kind is a fallback for items with neither a price
                          nor a caption — never a second copy of the caption. */}
                      {typeof item.price === 'number' ? (
                        <span className="numeric font-sans text-[0.8125rem] tracking-[0.06em] text-mist/75">
                          {rupees.format(item.price)}
                        </span>
                      ) : !item.meta ? (
                        <span className="font-sans text-micro uppercase tracking-[0.2em] text-sage/50">
                          {item.kind}
                        </span>
                      ) : (
                        <span />
                      )}
                      <button
                        type="button"
                        onClick={() => remove(item.id)}
                        className="font-sans text-micro font-medium uppercase text-sage/50 transition-colors duration-300 hover:text-mist"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <footer className="px-6 pb-8 pt-5 sm:px-8">
            <span className="hairline mb-5 block h-px" />
            {total > 0 && (
              <div className="mb-5 flex items-baseline justify-between">
                <span className="font-sans text-micro font-medium uppercase text-sage/60">
                  Saved value
                </span>
                <span className="numeric font-sans text-[0.9375rem] tracking-[0.04em] text-mist">
                  {rupees.format(total)}
                </span>
              </div>
            )}
            <Button variant="primary" className="w-full" href="/moodboard">
              Open full board
            </Button>
            <button
              type="button"
              onClick={clear}
              className="mt-4 block w-full text-center font-sans text-micro font-medium uppercase text-sage/45 transition-colors duration-300 hover:text-sage"
            >
              Clear board
            </button>
          </footer>
        )}
      </div>
    </>
  );
}
