import type { Metadata } from 'next';
import { MoodboardPage } from '@/components/pages/MoodboardPage';

export const metadata: Metadata = { title: 'Your Moodboard' };

export default function Page() {
  return <MoodboardPage />;
}
