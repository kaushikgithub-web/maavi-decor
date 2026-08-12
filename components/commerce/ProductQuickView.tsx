'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useScrollLock } from '@/components/providers/SmoothScrollProvider';
import { SaveControl } from '@/components/moodboard/SaveControl';
import { Button } from '@/components/ui/Button';
import { Hairline } from '@/components/system/editorial';
import { useMoodboard } from '@/lib/moodboard/MoodboardProvider';
import { cn } from '@/lib/utils/cn';
import type { Product } from '@/lib/products';

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/** How far the magnifier pushes in. Past ~2.5× a 1200px source goes soft. */
const ZOOM = 2.3;

/** Must match the transition durations below, or content vanishes mid-exit. */
const TRANSITION_MS = 560;

/**
 * The quick view.
 *
 * Photograph left, details right. The image magnifies under the pointer the way
 * a catalogue loupe would — the transform origin tracks the cursor, so you are
 * inspecting the glaze rather than operating a control.
 *
 * The zoom is written straight to the node on pointermove rather than held in
 * state: a re-render per mouse event would drop frames on the exact interaction
 * that is supposed to feel expensive.
 *
 * Touch has no hover, so there it is tap-to-toggle and pinch still works.
 */
export function ProductQuickView({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const open = Boolean(product);
  const panelRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const { setOpen: setBoardOpen } = useMoodboard();

  /**
   * The panel outlives the selection.
   *
   * `onClose` clears the product immediately, so rendering straight from
   * `product` tore the contents out of the DOM on the same frame the exit
   * transition began — there was nothing left on screen to animate, which is
   * why closing looked instant. `shown` holds the last product until the
   * transition has actually finished.
   */
  const [shown, setShown] = useState<Product | null>(product);

  useEffect(() => {
    if (product) {
      setShown(product);
      return;
    }
    const timer = window.setTimeout(() => setShown(null), TRANSITION_MS);
    return () => window.clearTimeout(timer);
  }, [product]);

  useScrollLock(open);

  useEffect(() => {
    if (!open) {
      setZoomed(false);
      return;
    }
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') return onClose();
      if (event.key !== 'Tab') return;

      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
  }, [open, onClose]);

  const track = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const inner = frame.firstElementChild as HTMLElement | null;
    if (inner) inner.style.transformOrigin = `${x}% ${y}%`;
  }, []);

  const enter = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    setZoomed(true);
  }, []);

  return (
    <>
      <div
        aria-hidden
        onClick={onClose}
        className={cn(
          'fixed inset-0 z-[170] bg-ink/85 transition-opacity',
          open
            ? 'pointer-events-auto opacity-100 duration-500 ease-aperture'
            : 'pointer-events-none opacity-0 duration-[420ms] ease-aperture-reverse'
        )}
      />

      <div
        aria-hidden={!open || undefined}
        className={cn(
          'fixed inset-0 z-[180] flex items-end justify-center p-0 sm:items-center sm:p-6',
          open ? 'pointer-events-auto' : 'pointer-events-none'
        )}
      >
        <div
          ref={panelRef}
          data-quickview={open ? 'open' : 'closed'}
          /* Only a dialog while it IS one. Left permanently on, this and the
             other three overlays announce themselves as four open modals and a
             closed one still swallows clicks meant for the page. */
          role={open ? 'dialog' : undefined}
          aria-modal={open || undefined}
          aria-hidden={!open || undefined}
          inert={!open}
          aria-label={shown ? `${shown.name} — details` : 'Product details'}
          className={cn(
            'aperture grain relative flex max-h-[94svh] w-full max-w-[70rem] flex-col overflow-hidden bg-pine sm:rounded-lg',
            open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          )}
          data-aperture={open ? 'open' : 'closed'}
          /**
           * The whole transition is declared here, not in classes.
           *
           * The `aperture` utility uses the `transition` SHORTHAND, which resets
           * `transition-property` — so a Tailwind `transition-[transform,opacity]`
           * on the same element gets clobbered and only the clip animates. That
           * is why the panel's opacity snapped to zero while the aperture closed
           * behind it. One declaration, four properties, no cascade race.
           *
           * Exit mirrors entry rather than shortening it: the aperture closes
           * back to its slit, the panel drops back down, and the easing runs the
           * reversed bezier so motion accelerates out of rest instead of
           * decelerating into it.
           */
          style={
            {
              '--ap-duration': `${TRANSITION_MS}ms`,
              transition: (['--ap-inset', '--ap-radius', 'transform', 'opacity'] as const)
                .map(
                  (prop) =>
                    `${prop} ${TRANSITION_MS}ms var(${
                      open ? '--ease-aperture' : '--ease-aperture-reverse'
                    })`
                )
                .join(', '),
            } as React.CSSProperties
          }
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-20 font-sans text-micro font-medium uppercase tracking-[0.18em] text-sage transition-colors duration-300 hover:text-mist sm:right-6 sm:top-6"
          >
            Close
          </button>

          {shown && (
            <div className="grid flex-1 overflow-y-auto lg:grid-cols-2 lg:overflow-visible">
              {/* ── the loupe ── */}
              <div
                ref={frameRef}
                onPointerEnter={enter}
                onPointerMove={zoomed ? track : undefined}
                onPointerLeave={() => setZoomed(false)}
                onClick={() => setZoomed((v) => !v)}
                className="relative aspect-[4/5] w-full shrink-0 cursor-zoom-in overflow-hidden bg-moss lg:aspect-auto lg:h-full"
              >
                <div
                  className="absolute inset-0 transition-transform duration-[600ms] ease-editorial will-change-transform"
                  style={{ transform: `scale(${zoomed ? ZOOM : 1})` }}
                >
                  <Image
                    src={shown.src}
                    alt={shown.alt}
                    fill
                    placeholder="blur"
                    quality={82}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <span
                  aria-hidden
                  className={cn(
                    'pointer-events-none absolute bottom-4 left-4 font-sans text-micro font-medium uppercase tracking-[0.2em] text-mist/70 transition-opacity duration-500',
                    zoomed ? 'opacity-0' : 'opacity-100'
                  )}
                >
                  Hover to inspect
                </span>
              </div>

              {/* ── the details ── */}
              <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-12">
                <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/65">
                  {shown.collections[0]?.replace(/-/g, ' ') ?? 'Maavi'}
                </span>

                <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-light leading-[1.05] text-mist">
                  {shown.name}
                </h2>

                <p className="mt-4 font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/70">
                  {shown.meta}
                </p>

                <p className="mt-6 max-w-[46ch] font-sans text-[0.9375rem] font-light leading-relaxed text-mist/70">
                  Made in {shown.materials.join(' and ').toLowerCase()}, and chosen for how it
                  behaves in Indian light. Every piece varies a little — that is the point of
                  buying something a person made.
                </p>

                <Hairline className="mt-8" />

                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <span className="numeric font-sans text-[1.0625rem] tracking-[0.04em] text-mist">
                    {rupees.format(shown.price)}
                  </span>
                  <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/50">
                    Incl. taxes
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Button variant="primary">Add</Button>
                  <Button variant="ghost" onClick={() => setBoardOpen(true)}>
                    View moodboard
                  </Button>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
                  <SaveControl
                    item={{
                      id: `product:${shown.id}`,
                      kind: 'product',
                      name: shown.name,
                      meta: shown.meta,
                      price: shown.price,
                      image: shown.src.src,
                      href: shown.href,
                    }}
                    label="Save to moodboard"
                    savedLabel="Saved to moodboard"
                  />
                  <Link
                    href={shown.href}
                    className="font-sans text-micro font-medium uppercase tracking-[0.18em] text-sage transition-colors duration-300 hover:text-mist"
                  >
                    Full details
                  </Link>
                </div>

                <p className="mt-8 font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/45">
                  Free delivery over ₹4,999 · 7-day returns
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
