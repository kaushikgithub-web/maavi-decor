import { cn } from '@/lib/utils/cn';

export type Ground =
  | 'ink'
  | 'pine'
  | 'moss'
  | 'stone'
  | 'paper'
  | 'black'
  | 'none';

const GROUNDS: Record<Ground, string> = {
  ink: 'bg-ink text-mist',
  pine: 'bg-pine text-mist',
  moss: 'bg-moss text-mist',
  stone: 'bg-stone text-ink',
  paper: 'bg-[#F4F1EA] text-ink',
  black: 'bg-[#02100F] text-mist',
  none: '',
};

interface SectionProps {
  /** Two digits. Drives the eyebrow numeral and the margin rail marker. */
  index: string;
  /** Machine name, used for the anchor and for analytics. */
  id: string;
  ground?: Ground;
  /** Accessible name — every section is a landmark. */
  label: string;
  className?: string;
  /** Turn off the standard page margin for full-bleed sections. */
  bleed?: boolean;
  children: React.ReactNode;
}

/**
 * The section scaffold.
 *
 * Every section is a labelled landmark on a declared ground, carrying its own
 * index. Grounds come from a closed list so the alternation ledger in Part 4 of
 * the architecture stays enforceable — a section cannot invent a background.
 *
 * Server component by design. Sections opt into client behaviour by nesting
 * client islands, never by making the whole section interactive.
 */
export function Section({
  index,
  id,
  ground = 'ink',
  label,
  className,
  bleed = false,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      data-section={index}
      data-ground={ground}
      className={cn(
        'relative isolate w-full',
        GROUNDS[ground],
        ground !== 'none' && 'grain',
        className
      )}
    >
      {bleed ? (
        children
      ) : (
        <div className="mx-auto w-full max-w-[1680px] px-[var(--spacing-margin)]">{children}</div>
      )}
    </section>
  );
}
