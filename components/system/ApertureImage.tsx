'use client';

import Image from 'next/image';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils/cn';
import { Aperture } from './Aperture';
import { ApertureGlyph } from './ApertureGlyph';
import { SaveControl } from '@/components/moodboard/SaveControl';
import type { MoodboardItem } from '@/lib/moodboard/types';

interface ApertureImageProps {
  src: string;
  alt: string;
  sizes: string;
  /** Tailwind aspect utility, e.g. "aspect-[4/5]". Owner sets the ratio. */
  ratio?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  quality?: number;
  delay?: number;
  /** Editorial layer revealed by the gesture. Omit to disable the gesture. */
  caption?: {
    name: string;
    meta?: string;
    place?: string;
    price?: number;
    href?: string;
  };
  /** Present ⇒ the revealed layer carries a Save control. */
  save?: MoodboardItem | MoodboardItem[];
  /** Hide the discoverability glyph on decorative images. */
  showGlyph?: boolean;
}

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * THE GESTURE — §1.3.
 *
 * Tap any image and its aperture opens *within* the frame, sliding the
 * photograph back and revealing the editorial layer beneath: material, maker,
 * place, price and Save. Tap again, or anywhere outside, and it closes.
 *
 *   mobile   single tap — primary and native
 *   desktop  click, or hover-dwell for 400ms
 *   keyboard Enter / Space on the focused image, Escape closes
 *
 * A 14px aperture glyph fades in at the lower-left on first viewport entry,
 * then holds. It is never animated again — the site does not fidget.
 */
export function ApertureImage({
  src,
  alt,
  sizes,
  ratio = 'aspect-[4/5]',
  className,
  imageClassName,
  priority = false,
  quality = 80,
  delay = 0,
  caption,
  save,
  showGlyph = true,
}: ApertureImageProps) {
  const panelId = useId();
  const rootRef = useRef<HTMLElement>(null);
  const dwellRef = useRef<number>(0);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const interactive = Boolean(caption);

  const close = useCallback(() => setOpen(false), []);

  // Escape closes; a click anywhere outside closes. Both required by §1.3.
  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };

    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open, close]);

  const onEnter = useCallback(() => {
    if (!interactive) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    dwellRef.current = window.setTimeout(() => setOpen(true), 400);
  }, [interactive]);

  const onLeave = useCallback(() => {
    window.clearTimeout(dwellRef.current);
    setOpen(false);
  }, []);

  return (
    <figure
      ref={rootRef}
      className={cn('group relative overflow-hidden bg-moss', ratio, className)}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
    >
      {!loaded && <span aria-hidden className="skeleton absolute inset-0 block" />}

      <Aperture className="absolute inset-0" delay={delay}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={quality}
          priority={priority}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={cn(
            'object-cover transition-[opacity,transform] duration-700 ease-editorial',
            loaded ? 'opacity-100' : 'opacity-0',
            // The photograph steps back as the editorial layer comes forward.
            open && 'scale-[1.03]',
            imageClassName
          )}
        />
      </Aperture>

      {interactive && (
        <>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={`${open ? 'Hide' : 'Show'} details for ${caption?.name ?? alt}`}
            onClick={(event) => {
              event.preventDefault();
              setOpen((v) => !v);
            }}
            className="absolute inset-0 z-10 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-sage"
            data-cursor="media"
          />

          {showGlyph && (
            <span
              aria-hidden
              className={cn(
                'pointer-events-none absolute bottom-3 left-3 z-20 text-mist/70 transition-opacity duration-500 ease-editorial',
                loaded ? 'opacity-100' : 'opacity-0',
                open && 'opacity-0'
              )}
            >
              <ApertureGlyph />
            </span>
          )}

          {/* The editorial layer. Revealed through its own aperture — the same
              primitive, one level down. */}
          <div
            id={panelId}
            aria-hidden={!open}
            className={cn(
              'aperture pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-ink/92 px-4 pb-4 pt-5 sm:px-5 sm:pb-5',
              'transition-opacity duration-500 ease-aperture',
              open ? 'opacity-100' : 'opacity-0'
            )}
            data-aperture={open ? 'open' : 'closed'}
            style={{ '--ap-duration': '520ms' } as React.CSSProperties}
          >
            <span className="hairline mb-3 block h-px w-full" />

            <p className="font-display text-[1.0625rem] font-light leading-none text-mist">
              {caption?.name}
            </p>

            {(caption?.meta || caption?.place) && (
              <p className="mt-2 font-sans text-micro font-medium uppercase text-sage/70">
                {[caption?.meta, caption?.place].filter(Boolean).join(' · ')}
              </p>
            )}

            <div className="mt-3 flex items-center justify-between gap-4">
              {typeof caption?.price === 'number' ? (
                <span className="numeric font-sans text-[0.8125rem] font-normal tracking-[0.06em] text-mist/80">
                  {rupees.format(caption.price)}
                </span>
              ) : (
                <span />
              )}

              {save && (
                <span className="pointer-events-auto">
                  <SaveControl item={save} />
                </span>
              )}
            </div>
          </div>
        </>
      )}
    </figure>
  );
}
