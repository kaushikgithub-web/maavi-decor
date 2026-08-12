import Link from 'next/link';
import type { Metadata } from 'next';
import { PageShell } from '@/components/system/PageShell';
import { ROOM_ENTRIES } from '@/lib/catalogue';

export const metadata: Metadata = { title: 'Rooms' };

export default function RoomsIndex() {
  return (
    <PageShell
      index="—"
      eyebrow="Rooms"
      title="Start where you actually spend your time."
      lede="Seven rooms, including the two an Indian home is really lived in — the balcony and the entryway."
    >
      <ul className="mt-[clamp(2.5rem,7vh,4rem)]">
        {ROOM_ENTRIES.map((entry, i) => (
          <li key={entry.slug} className="border-t border-sage/15 last:border-b last:border-sage/15">
            <Link
              href={`/rooms/${entry.slug}`}
              data-cursor="link"
              className="group flex items-baseline justify-between gap-6 py-6"
            >
              <span className="flex items-baseline gap-5">
                <span className="numeric font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/45">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-[clamp(1.5rem,3.4vw,2.25rem)] font-light leading-none text-mist transition-opacity duration-500 ease-ui group-hover:opacity-70">
                  {entry.title}
                </span>
              </span>
              <span className="hidden max-w-[38ch] text-right font-sans text-[0.8125rem] font-light text-mist/50 sm:block">
                {entry.lede}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
