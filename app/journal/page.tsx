import type { Metadata } from 'next';
import { PageShell } from '@/components/system/PageShell';

export const metadata: Metadata = { title: 'The Journal' };

export default function JournalPage() {
  return (
    <PageShell
      index="—"
      eyebrow="The Journal"
      title="Rooms, objects, and the light in them."
      lede="Styling notes, material studies and seasonal thinking, written by the people who choose what we sell. One letter a month, and rather more than that here."
      links={[
        { label: 'Home', href: '/' },
        { label: 'Collections', href: '/collections' },
      ]}
    />
  );
}
