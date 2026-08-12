import { notFound } from 'next/navigation';
import { PageShell } from '@/components/system/PageShell';
import { COLLECTION_ENTRIES, findEntry } from '@/lib/catalogue';

export function generateStaticParams() {
  return COLLECTION_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = findEntry(COLLECTION_ENTRIES, slug);
  return { title: entry?.title ?? 'Collection' };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = findEntry(COLLECTION_ENTRIES, slug);
  if (!entry) notFound();

  return (
    <PageShell
      index="—"
      eyebrow="Collection"
      title={entry.title}
      lede={entry.lede}
      links={[
        { label: 'All collections', href: '/collections' },
        { label: 'Shop by room', href: '/rooms' },
        { label: 'Home', href: '/' },
      ]}
    />
  );
}
