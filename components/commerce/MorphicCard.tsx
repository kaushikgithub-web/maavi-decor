'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Aperture } from '@/components/system/Aperture';
import { SaveControl } from '@/components/moodboard/SaveControl';
import type { Product } from '@/lib/products';

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * THE PRODUCT CARD — raised face, framed photograph.
 *
 * One definition, used in every rail and grid on the site: the collections
 * grid, the room edits, the collection interleaves on the homepage, the
 * material rail and search.
 *
 * Same warm two-tone face and inset highlight/shadow lighting as the carousel,
 * scaled down, with the photograph framed inside at a smaller radius rather
 * than a cut-out floating on it. Radius steps down with the card — holding 45px
 * at this size makes the frame read as a pill.
 *
 * Shares the carousel's rule-breaking: shadows, inset lighting, gradients,
 * large radii, and two warm greys outside the palette. Confined to this file
 * and ProductCarousel.tsx so both revert together.
 */
export function MorphicCard({
  product,
  onOpen,
  delay = 0,
  sizes,
}: {
  product: Product;
  /**
   * Present on surfaces that carry a quick view. Without it the card is a plain
   * link to the product — a server-rendered rail cannot pass a handler, and a
   * card that looks clickable but isn't is worse than either.
   */
  onOpen?: (product: Product) => void;
  delay?: number;
  sizes: string;
}) {
  const faceClass =
    'block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#eaaa4d]';

  const face = (
    <>
      <Aperture
        delay={delay}
        className="block aspect-square w-full overflow-hidden rounded-[20px] bg-[#332e2b]"
      >
        <Image
          src={product.src}
          alt={product.alt}
          fill
          placeholder="blur"
          quality={78}
          sizes={sizes}
          className="object-cover transition-transform duration-500 ease-editorial group-hover/plate:scale-105"
        />
      </Aperture>

      <h3 className="mt-3 truncate px-1 text-center text-[11px] font-bold uppercase tracking-widest text-white">
        {product.name}
      </h3>

      <div className="mt-1.5 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 px-1 text-[9px] font-medium text-[#b5afa9]">
        <span className="numeric">{rupees.format(product.price)}</span>
        <span className="truncate">{product.tags?.[0] ?? product.meta}</span>
      </div>
    </>
  );

  return (
    <article
      className="group/plate flex flex-col rounded-[28px] p-3 transition-transform duration-500 ease-ui hover:-translate-y-1 sm:p-3.5"
      style={{
        background: 'linear-gradient(225deg, #4d4742, #3e3835)',
        boxShadow:
          '-14px 14px 28px rgba(0, 0, 0, 0.34), 10px -10px 26px rgba(255, 255, 255, 0.03), inset -1.25px 1.25px 0px rgba(255, 255, 255, 0.11), inset 1.25px -1.25px 0px rgba(0, 0, 0, 0.22)',
      }}
    >
      {onOpen ? (
        <button
          type="button"
          onClick={() => onOpen(product)}
          aria-haspopup="dialog"
          aria-label={`Open ${product.name}`}
          data-cursor="media"
          className={faceClass}
        >
          {face}
        </button>
      ) : (
        <Link href={product.href} data-cursor="media" className={faceClass}>
          {face}
        </Link>
      )}

      <div className="mt-3 flex justify-center border-t border-white/10 pt-2.5">
        <SaveControl
          item={{
            id: `product:${product.id}`,
            kind: 'product',
            name: product.name,
            meta: product.meta,
            price: product.price,
            image: product.src.src,
            href: product.href,
          }}
          className="text-[9px] text-[#b5afa9] hover:text-white"
        />
      </div>
    </article>
  );
}
