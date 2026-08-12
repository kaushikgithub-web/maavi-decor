import { notFound } from 'next/navigation';
import { PageShell } from '@/components/system/PageShell';
import { ROOM_ENTRIES, findEntry } from '@/lib/catalogue';

export function generateStaticParams() {
  return ROOM_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = findEntry(ROOM_ENTRIES, slug);
  return { title: entry?.title ?? 'Room' };
}

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = findEntry(ROOM_ENTRIES, slug);
  if (!entry) notFound();

  return (
    <PageShell
      index="—"
      eyebrow="Room"
      title={entry.title}
      lede={entry.lede}
      links={[
        { label: 'All rooms', href: '/rooms' },
        { label: 'Collections', href: '/collections' },
        { label: 'Home', href: '/' },
      ]}
    />
  );
}
