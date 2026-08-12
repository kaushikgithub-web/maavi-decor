import { notFound } from 'next/navigation';
import { PageShell } from '@/components/system/PageShell';
import { STYLE_ENTRIES, findEntry } from '@/lib/catalogue';

export function generateStaticParams() {
  return STYLE_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = findEntry(STYLE_ENTRIES, slug);
  return { title: entry?.title ?? 'Style' };
}

export default async function StylePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = findEntry(STYLE_ENTRIES, slug);
  if (!entry) notFound();

  return (
    <PageShell
      index="—"
      eyebrow="Style"
      title={entry.title}
      lede={entry.lede}
      links={[
        { label: 'All styles', href: '/#seven-ways' },
        { label: 'Collections', href: '/collections' },
        { label: 'Home', href: '/' },
      ]}
    />
  );
}
