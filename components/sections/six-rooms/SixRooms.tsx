import Image from 'next/image';
import Link from 'next/link';
import { Section } from '@/components/system/Section';
import { Aperture } from '@/components/system/Aperture';
import { SaveControl } from '@/components/moodboard/SaveControl';
import { Eyebrow } from '@/components/system/editorial';
import { MorphicCard } from '@/components/commerce/MorphicCard';
import { cn } from '@/lib/utils/cn';
import { PRODUCTS, byCollection, pick, type Product } from '@/lib/products';
import { COLLECTIONS, type CollectionCover } from './sixRooms.data';

/**
 * §03 · SIX ROOMS, ONE LIGHT
 *
 * First contact with product territory, framed as six magazine covers. The
 * visitor should feel they are turning pages, not filtering categories — so
 * there are no prices, no counts, and no "shop now".
 *
 * Panels alternate full-bleed and split so no two adjacent covers share a
 * composition, and they butt directly against each other with no gaps: the
 * stack itself is the motion. Unpinned — §1.5 allows only two pins on the
 * whole page and neither of them is here.
 *
 * Server component. The only client islands are the aperture reveal and the
 * save control.
 */
export function SixRooms() {
  return (
    <Section index="03" id="six-rooms" ground="ink" label="Featured collections" bleed>
      <header className="mx-auto w-full max-w-[1680px] px-[var(--spacing-margin)] pb-[clamp(2rem,6vh,4rem)] pt-[clamp(4rem,12vh,8rem)]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <Eyebrow index="03">Six rooms, one light</Eyebrow>
          <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/50">
            Autumn · Winter MMXXVI
          </span>
        </div>
        <span className="hairline mt-4 block h-px w-full" />
      </header>

      {COLLECTIONS.map((cover, i) => {
        const objects = pick(
          byCollection(cover.id).length ? byCollection(cover.id) : PRODUCTS,
          3,
          i * 2
        );

        return (
          <div key={cover.id}>
            <CoverPanel cover={cover} position={i + 1} total={COLLECTIONS.length} />
            <CoverObjects cover={cover} products={objects} />
          </div>
        );
      })}
    </Section>
  );
}

/**
 * Three objects between every cover.
 *
 * The covers sell the room; these sell what is in it. Three is the number that
 * keeps this a caption rather than a catalogue page — a fourth would turn the
 * whole section into a grid and undo the magazine rhythm above it.
 */
function CoverObjects({ cover, products }: { cover: CollectionCover; products: Product[] }) {
  if (!products.length) return null;

  return (
    <div className="mx-auto w-full max-w-[1680px] px-[var(--spacing-margin)] py-[clamp(2.5rem,7vh,4.5rem)]">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/65">
          Three from {cover.name.toLowerCase()}
        </span>
        <Link
          href={cover.href}
          data-cursor="link"
          className="group relative font-sans text-micro font-medium uppercase tracking-[0.18em] text-sage transition-colors duration-500 hover:text-mist"
        >
          See all
          <span className="absolute -bottom-1.5 left-0 block h-px w-full origin-left bg-current transition-transform duration-500 ease-ui group-hover:scale-x-0" />
        </Link>
      </div>

      {/* Three, held to a readable card size rather than stretched across the
          measure — a 500px-wide product card reads as a banner. */}
      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-5 lg:gap-6">
        {products.map((product, i) => (
          <div
            key={`${cover.id}-${product.id}`}
            /* Third card is hidden on the narrowest screens: two columns of
               three leaves an orphan, and an orphan reads as a mistake. */
            className={i === 2 ? 'hidden lg:block' : undefined}
          >
            <MorphicCard
              product={product}
              delay={i * 80}
              sizes="(min-width: 1024px) 18vw, 46vw"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function CoverPanel({
  cover,
  position,
  total,
}: {
  cover: CollectionCover;
  position: number;
  total: number;
}) {
  const isSplit = cover.variant === 'split';
  const imageRight = cover.side === 'right';

  const meta = (
    <>
      <span className="numeric font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/70">
        {String(position).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>

      <h3 className="mt-4 font-display text-cover font-light leading-none text-mist">
        {cover.name}
      </h3>

      <p className="mt-4 max-w-[24ch] font-sans text-[0.9375rem] font-light leading-relaxed text-mist/70">
        {cover.coverLine}
      </p>

      <div className="mt-7 flex items-center gap-8">
        <Link
          href={cover.href}
          data-cursor="link"
          className="group relative inline-block font-sans text-micro font-medium uppercase tracking-[0.18em] text-mist"
        >
          Enter
          <span className="absolute -bottom-1.5 left-0 block h-px w-full origin-left bg-sage transition-transform duration-500 ease-ui group-hover:scale-x-0" />
        </Link>

        <SaveControl
          item={{
            id: `collection:${cover.id}`,
            kind: 'collection',
            name: cover.name,
            meta: 'Collection',
            image: cover.src.src,
            href: cover.href,
          }}
        />
      </div>
    </>
  );

  /* ── Full-bleed: photograph fills the panel, type sits on the lower third ── */
  if (!isSplit) {
    return (
      <article className="relative h-[76svh] min-h-[420px] w-full overflow-hidden lg:h-[88svh]">
        <Aperture className="absolute inset-0">
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            placeholder="blur"
            quality={80}
            sizes="100vw"
            style={{ objectPosition: cover.position }}
            className="object-cover"
          />
        </Aperture>

        {/* Single-hue scrim, weighted to the type. No new colour. */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(5,31,32,0.88) 0%, rgba(5,31,32,0.46) 26%, rgba(5,31,32,0.08) 52%, rgba(5,31,32,0.22) 100%)',
          }}
        />

        <div className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-[1680px] px-[var(--spacing-margin)] pb-[clamp(2rem,6vh,4rem)]">
          <div className="max-w-[34rem]">{meta}</div>
        </div>
      </article>
    );
  }

  /* ── Split: photograph beside the type on desktop, full-bleed on mobile ── */
  return (
    <article className="relative h-[76svh] min-h-[420px] w-full overflow-hidden lg:grid lg:h-[88svh] lg:grid-cols-12 lg:overflow-visible">
      <div
        className={cn(
          'absolute inset-0 overflow-hidden lg:relative lg:col-span-7',
          imageRight ? 'lg:col-start-6' : 'lg:col-start-1'
        )}
      >
        <Aperture className="absolute inset-0">
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            placeholder="blur"
            quality={80}
            sizes="(min-width: 1024px) 58vw, 100vw"
            style={{ objectPosition: cover.position }}
            className="object-cover"
          />
        </Aperture>

        <div
          aria-hidden
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(to top, rgba(5,31,32,0.88) 0%, rgba(5,31,32,0.46) 26%, rgba(5,31,32,0.08) 52%, rgba(5,31,32,0.22) 100%)',
          }}
        />
      </div>

      <div
        className={cn(
          'absolute inset-x-0 bottom-0 px-[var(--spacing-margin)] pb-[clamp(2rem,6vh,4rem)]',
          'lg:static lg:col-span-5 lg:flex lg:flex-col lg:justify-center lg:px-[clamp(2rem,4vw,4.5rem)] lg:pb-0',
          imageRight ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-8'
        )}
      >
        <div className="max-w-[34rem]">{meta}</div>
      </div>
    </article>
  );
}
