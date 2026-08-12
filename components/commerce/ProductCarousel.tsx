'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useCallback } from 'react';
import { cn } from '@/lib/utils/cn';
import type { Product } from '@/lib/products';

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * The card carousel — built to the supplied reference implementation.
 *
 * Everything here is the client's specification, reproduced literally: the
 * ±70% / 0.85 geometry, the 45px radii, the two-tone warm faces, the exact
 * drop-shadow and inset-lighting values, the bold tracked title, the tag row,
 * the 90% contained product image with its own drop shadow, and the amber
 * active dot.
 *
 * ── ON RECORD ─────────────────────────────────────────────────────────────
 * This component deliberately breaks four of the brand's own rules: drop
 * shadows, inset neumorphic lighting, background gradients, and large corner
 * radii. It also introduces two colours outside the six-plus-stone palette
 * (#4d4742 / #3e3835 warm greys, #eaaa4d amber).
 *
 * That is an explicit, repeated client decision. It is quarantined to this one
 * file — nothing else on the site imports these values — so reverting to the
 * editorial rail is a single delete.
 * ──────────────────────────────────────────────────────────────────────────
 *
 * What was added on top of the reference, and only this: real buttons with
 * `aria-current`, arrow-key navigation and roving tabindex, so the carousel is
 * not mouse-only. Geometry, colour and motion are untouched.
 */
export function ProductCarousel({
  products,
  activeIndex,
  onChange,
  onOpen,
}: {
  products: Product[];
  activeIndex: number;
  onChange: (index: number) => void;
  /** Clicking a card opens it. Navigation is the dots and the arrow keys. */
  onOpen: (product: Product) => void;
}) {
  const count = products.length;

  const select = useCallback(
    (index: number) => onChange(((index % count) + count) % count),
    [count, onChange]
  );

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        select(activeIndex + 1);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        select(activeIndex - 1);
      }
    },
    [activeIndex, select]
  );

  if (!count) return null;

  return (
    <div className="relative z-20 mx-auto my-8 flex w-full max-w-5xl flex-col items-center justify-center overflow-visible md:my-12">
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Featured objects"
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="relative flex h-[380px] w-full items-center justify-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#eaaa4d] md:h-[450px]"
      >
        {products.map((product, index) => {
          const isActive = index === activeIndex;
          const isPrev = index === activeIndex - 1 || (activeIndex === 0 && index === count - 1);
          const isNext = index === activeIndex + 1 || (activeIndex === count - 1 && index === 0);

          let x: string | number = 0;
          let scale = 1;
          let zIndex = 10;
          let opacity = 1;

          if (isPrev) {
            x = '-70%';
            scale = 0.85;
            zIndex = 5;
          } else if (isNext) {
            x = '70%';
            scale = 0.85;
            zIndex = 5;
          } else if (!isActive) {
            opacity = 0;
            zIndex = 0;
          }

          return (
            <motion.button
              key={product.id}
              type="button"
              initial={false}
              animate={{ x, scale, zIndex, opacity }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => {
                select(index);
                onOpen(product);
              }}
              aria-haspopup="dialog"
              aria-current={isActive}
              aria-hidden={!isActive && !isPrev && !isNext}
              tabIndex={isActive ? 0 : -1}
              data-cursor="media"
              className="group absolute flex h-[340px] w-[300px] cursor-pointer flex-col items-center rounded-[45px] p-6 text-center md:h-[420px] md:w-[380px] md:p-8"
              style={{
                background: isActive
                  ? 'linear-gradient(225deg, #4d4742, #3e3835)'
                  : 'linear-gradient(225deg, #48423e, #423c38)',
                boxShadow: isActive
                  ? '-35px 35px 60px rgba(0, 0, 0, 0.45), 20px -20px 50px rgba(255, 255, 255, 0.04), inset -1.5px 1.5px 0px rgba(255, 255, 255, 0.12), inset 1.5px -1.5px 0px rgba(0, 0, 0, 0.25)'
                  : '-15px 15px 30px rgba(0, 0, 0, 0.3), 10px -10px 30px rgba(255, 255, 255, 0.02), inset -1px 1px 0px rgba(255, 255, 255, 0.08), inset 1px -1px 0px rgba(0, 0, 0, 0.15)',
              }}
            >
              <h3 className="text-lg font-bold uppercase tracking-widest text-white md:text-xl">
                {product.name}
              </h3>

              <div className="mt-2 flex flex-wrap justify-center gap-4 text-[10px] font-medium text-[#b5afa9] md:text-xs">
                <span className="numeric">{rupees.format(product.price)}</span>
                {(product.tags ?? [product.meta]).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="pointer-events-none relative mt-6 flex w-full flex-1 items-center justify-center">
                <div
                  className={cn(
                    'relative h-[90%] w-[90%]',
                    // A keyed product floats on the card. One without a cut-out
                    // is framed instead — a rectangular photograph pretending to
                    // float reads as a mistake, while a frame reads as a choice.
                    !product.cutout && 'overflow-hidden rounded-[28px]'
                  )}
                >
                  <Image
                    src={product.cutout ?? product.src}
                    alt={product.name}
                    fill
                    quality={82}
                    sizes="(min-width: 768px) 342px, 270px"
                    className={cn(
                      'transition-transform duration-500 group-hover:scale-105',
                      product.cutout
                        ? 'object-contain drop-shadow-[0_20px_25px_rgba(0,0,0,0.5)]'
                        : 'object-cover'
                    )}
                  />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="z-20 mt-10 flex items-center justify-center gap-4">
        {products.map((product, index) => (
          <button
            key={product.id}
            type="button"
            onClick={() => select(index)}
            aria-label={`Show ${product.name}`}
            aria-current={index === activeIndex}
            className={cn(
              'h-2.5 w-2.5 rounded-full transition-all duration-300',
              index === activeIndex ? 'bg-[#eaaa4d]' : 'bg-[#e0dedc]'
            )}
          />
        ))}
      </div>
    </div>
  );
}
