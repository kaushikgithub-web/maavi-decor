import type { Metadata } from 'next';
import Link from 'next/link';
import { Eyebrow, Hairline } from '@/components/system/editorial';
import { MorphicCard } from '@/components/commerce/MorphicCard';
import { PRODUCTS } from '@/lib/products';

export const metadata: Metadata = { title: 'Search' };

/**
 * Search results.
 *
 * Matching runs over name, material, room and collection so "brass", "bedroom"
 * and "vase" all return something sensible. It is a linear scan over a local
 * catalogue by design — when the catalogue API lands, only this function moves.
 */
function search(term: string) {
  const q = term.trim().toLowerCase();
  if (!q) return [];
  return PRODUCTS.filter((product) =>
    [product.name, product.meta, ...product.rooms, ...product.collections, ...product.materials]
      .join(' ')
      .toLowerCase()
      .includes(q)
  );
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = '' } = await searchParams;
  const results = search(q);

  return (
    <main id="main" className="grain relative min-h-screen bg-ink">
      <div className="mx-auto w-full max-w-[1680px] px-[var(--spacing-margin)] pb-[clamp(5rem,14vh,9rem)] pt-[clamp(9rem,20vh,13rem)]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <Eyebrow index="—">Search</Eyebrow>
          <span className="numeric font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/50">
            {String(results.length).padStart(2, '0')} results
          </span>
        </div>
        <Hairline className="mt-4" />

        <h1 className="mt-[clamp(1.5rem,5vh,3rem)] font-display text-statement font-light text-mist">
          {q ? `“${q}”` : 'What are you looking for?'}
        </h1>

        {q && results.length === 0 && (
          <p className="mt-6 max-w-[52ch] font-sans text-lede font-light text-mist/72">
            Nothing under that name yet. Try a material — brass, stoneware, teak — or a room,
            and we will show you what sits in it.
          </p>
        )}

        {results.length > 0 && (
          <div className="mt-[clamp(2.5rem,7vh,4rem)] grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-5">
            {results.map((product, i) => (
              <MorphicCard
                key={product.id}
                product={product}
                delay={i * 60}
                sizes="(min-width: 1024px) 18vw, (min-width: 768px) 23vw, (min-width: 640px) 31vw, 46vw"
              />
            ))}
          </div>
        )}

        <div className="mt-[clamp(3rem,9vh,5rem)] flex flex-wrap gap-x-10 gap-y-4">
          {['Collections', 'Rooms', 'Journal'].map((label) => (
            <Link
              key={label}
              href={`/${label.toLowerCase()}`}
              className="font-sans text-micro font-medium uppercase tracking-[0.18em] text-sage transition-colors duration-300 hover:text-mist"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
