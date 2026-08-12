import type { Metadata } from 'next';
import { CollectionsPage } from '@/components/pages/CollectionsPage';

export const metadata: Metadata = {
  title: 'Collections',
  description:
    'Eight collections, curated rather than catalogued. Ceramics, lighting, mirrors, wall decor and decor accents for homes across India.',
};

export default function Page() {
  return <CollectionsPage />;
}
