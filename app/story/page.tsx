import type { Metadata } from 'next';
import { PageShell } from '@/components/system/PageShell';
import { ProductRail } from '@/components/commerce/ProductRail';
import { PRODUCTS, pick } from '@/lib/products';

export const metadata: Metadata = { title: 'Our story' };

/**
 * The story page.
 *
 * Text alone made this a dead end: the visitor finishes reading and has nowhere
 * to go. The rail turns the last paragraph into a door — these are the objects
 * the story is actually about.
 */
export default function StoryPage() {
  const featured = pick(PRODUCTS, 8, 2);

  return (
    <PageShell
      index="—"
      eyebrow="Our story"
      title="We began in one room in Hyderabad."
      lede="A shelf of stoneware nobody wanted, and a conviction that the objects people live with should be made by someone they could name. Everything since has followed from that."
      links={[
        { label: 'For the trade', href: '/studio' },
        { label: 'Journal', href: '/journal' },
        { label: 'Home', href: '/' },
      ]}
    >
      <div className="mt-[clamp(3.5rem,10vh,6rem)]">
        <div className="mb-6 flex items-baseline justify-between gap-6">
          <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/65">
            What came of it
          </span>
          <span className="numeric font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/35">
            {String(featured.length).padStart(2, '0')}
          </span>
        </div>

        <ProductRail products={featured} label="Featured objects" bleed={false} />
      </div>
    </PageShell>
  );
}
