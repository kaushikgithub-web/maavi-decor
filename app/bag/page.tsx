import type { Metadata } from 'next';
import { BagPage } from '@/components/pages/BagPage';

export const metadata: Metadata = { title: 'Bag' };

export default function Page() {
  return <BagPage />;
}
