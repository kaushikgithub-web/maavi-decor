'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ProductQuickView } from '@/components/commerce/ProductQuickView';
import { ProductCarousel } from '@/components/commerce/ProductCarousel';
import { MorphicCard } from '@/components/commerce/MorphicCard';
import { Eyebrow, Hairline } from '@/components/system/editorial';
import { COLLECTION_ENTRIES } from '@/lib/catalogue';
import { PRODUCTS, byCollection, type Product } from '@/lib/products';
import { cn } from '@/lib/utils/cn';

/**
 * The collections page.
 *
 * Category tabs across the top, the chosen category's objects in the middle,
 * and a quick view on click — photograph left with a tracking magnifier,
 * details right.
 *
 * The tabs are typographic and sit on a hairline. Pills would turn the page
 * into an app; this has to keep reading as an index in a magazine.
 */
export function CollectionsPage() {
  const [active, setActive] = useState(0);
  const [quick, setQuick] = useState<Product | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(1);

  const entry = COLLECTION_ENTRIES[active];
  const products = useMemo(() => {
    const matched = byCollection(entry.slug);
    // Never show an empty category while the catalogue is still filling out.
    return matched.length ? matched : PRODUCTS;
  }, [entry.slug]);

  /**
   * The carousel shows THIS category's objects — the tabs have to change what
   * is on the cards, or they are decoration.
   *
   * Keyed products lead because a cut-out floating on the card is the intended
   * look; the rest follow and render framed instead. Only if a category has
   * nothing at all do we borrow from the wider catalogue.
   */
  const carouselProducts = useMemo(() => {
    const keyed = products.filter((p) => p.cutout);
    const rest = products.filter((p) => !p.cutout);
    const mine = [...keyed, ...rest];
    if (mine.length >= 3) return mine.slice(0, 6);
    const others = PRODUCTS.filter((p) => p.cutout && !mine.includes(p));
    return [...mine, ...others].slice(0, 6);
  }, [products]);

  // A shorter collection must not leave the carousel pointing past its end.
  const safeIndex = Math.min(carouselIndex, Math.max(0, carouselProducts.length - 1));
  if (safeIndex !== carouselIndex) setCarouselIndex(safeIndex);

  return (
    <main id="main" className="grain relative min-h-screen bg-ink">
      <div className="mx-auto w-full max-w-[1680px] px-[var(--spacing-margin)] pb-[clamp(5rem,14vh,9rem)] pt-[clamp(9rem,20vh,13rem)]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <Eyebrow index="—">Collections</Eyebrow>
          <span className="numeric font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/50">
            {String(COLLECTION_ENTRIES.length).padStart(2, '0')} collections
          </span>
        </div>

        <h1 className="mt-[clamp(1.5rem,5vh,3rem)] max-w-[20ch] font-display text-statement font-light text-mist">
          Everything, grouped by the room it belongs in.
        </h1>

        {/* ── the tabs ── */}
        <div className="mt-[clamp(2.5rem,7vh,4rem)]">
          <Hairline />
          <div className="rail flex snap-x snap-mandatory gap-7 overflow-x-auto pt-5 sm:gap-9">
            {COLLECTION_ENTRIES.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => setActive(i)}
                aria-current={i === active}
                data-cursor="link"
                className={cn(
                  'shrink-0 snap-start whitespace-nowrap pb-3 font-display text-[clamp(1.125rem,2.1vw,1.625rem)] font-light leading-none transition-opacity duration-500 ease-editorial',
                  i === active ? 'text-mist opacity-100' : 'text-mist opacity-35 hover:opacity-70'
                )}
              >
                {item.title.replace(/^The /, '')}
                <span
                  className={cn(
                    'mt-3 block h-px w-full origin-left bg-sage transition-transform duration-500 ease-ui',
                    i === active ? 'scale-x-100' : 'scale-x-0'
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <p className="max-w-[52ch] font-sans text-[0.9375rem] font-light leading-relaxed text-mist/60">
            {entry.lede}
          </p>
          <Link
            href={`/collections/${entry.slug}`}
            data-cursor="link"
            className="font-sans text-micro font-medium uppercase tracking-[0.18em] text-sage transition-colors duration-300 hover:text-mist"
          >
            Open collection →
          </Link>
        </div>

        {/* ── the carousel: cards sit directly on the page, no panel ── */}
        <div className="mt-[clamp(1rem,3vh,2rem)]">
          <ProductCarousel
            products={carouselProducts}
            activeIndex={carouselIndex}
            onChange={setCarouselIndex}
            onOpen={setQuick}
          />
        </div>

        {/* ── everything else in this collection ── */}
        <div className="mt-[clamp(3.5rem,10vh,6rem)] flex items-baseline justify-between gap-6">
          <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/65">
            All in {entry.title.replace(/^The /, '').toLowerCase()}
          </span>
          <span className="numeric font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/35">
            {String(products.length).padStart(2, '0')}
          </span>
        </div>
        <Hairline className="mt-4" />

        {/* Five across on desktop, and the cards step down in size to suit it.
            Raised faces in the same idiom as the carousel, but with the
            photograph framed inside rather than a cut-out floating on it. */}
        <div
          key={entry.slug}
          className="mt-[clamp(2rem,6vh,3.5rem)] grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-5"
        >
          {products.map((product, i) => (
            <MorphicCard
              key={product.id}
              product={product}
              onOpen={setQuick}
              delay={i * 50}
              sizes="(min-width: 1024px) 18vw, (min-width: 768px) 23vw, (min-width: 640px) 31vw, 46vw"
            />
          ))}
        </div>
      </div>

      <ProductQuickView product={quick} onClose={() => setQuick(null)} />
    </main>
  );
}
