import type { Metadata } from 'next';
import { PageShell } from '@/components/system/PageShell';

export const metadata: Metadata = { title: 'The Studio — Trade & Design' };

export default function StudioPage() {
  return (
    <PageShell
      index="—"
      eyebrow="For the trade"
      title="If you specify for a living, we should talk."
      lede="Trade pricing, project sourcing, physical sampling and a named contact. Unlimited moodboards, shareable by link and exportable as a PDF with dimensions and prices."
      links={[
        { label: 'Our story', href: '/story' },
        { label: 'Collections', href: '/collections' },
        { label: 'Home', href: '/' },
      ]}
    />
  );
}
