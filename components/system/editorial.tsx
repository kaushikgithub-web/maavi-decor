import { cn } from '@/lib/utils/cn';

/**
 * The editorial atoms.
 *
 * The hairline, the index numeral and the tracked eyebrow are the three devices
 * that carry the whole system. They replace every border, card, panel and icon
 * on the site, so they live in one file and are never re-typed inline.
 */

/** `02 — ON MAKING A HOME` */
export function Eyebrow({
  index,
  children,
  className,
  tone = 'sage',
  ...rest
}: React.ComponentPropsWithoutRef<'span'> & {
  index?: string;
  tone?: 'sage' | 'ink';
}) {
  return (
    <span
      {...rest}
      className={cn(
        'block font-sans text-micro font-medium uppercase sm:text-label',
        tone === 'sage' ? 'text-sage' : 'text-ink/60',
        className
      )}
    >
      {index && (
        <span className={cn('numeric mr-2', tone === 'sage' ? 'text-sage/55' : 'text-ink/40')}>
          {index} —
        </span>
      )}
      {children}
    </span>
  );
}

/** The 1px rule that divides, indexes and captions. */
export function Hairline({
  className,
  tone = 'sage',
}: {
  className?: string;
  tone?: 'sage' | 'ink';
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'block h-px w-full',
        tone === 'sage' ? 'hairline' : 'bg-ink/15',
        className
      )}
    />
  );
}

/** A short rule that anchors a CTA to the thought above it. */
export function Tick({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn('block h-px w-14 bg-sage/60 sm:w-20', className)}
    />
  );
}

/** `Nº 04` — the margin numeral. */
export function IndexNumeral({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'numeric font-sans text-micro font-medium uppercase text-sage/45',
        className
      )}
    >
      {value}
    </span>
  );
}

/** Small caption set beneath an image. Material, origin, or a fragment. */
export function Caption({
  children,
  className,
  tone = 'sage',
}: {
  children: React.ReactNode;
  className?: string;
  tone?: 'sage' | 'ink';
}) {
  return (
    <figcaption
      className={cn(
        'font-sans text-micro font-medium uppercase',
        tone === 'sage' ? 'text-sage/70' : 'text-ink/55',
        className
      )}
    >
      {children}
    </figcaption>
  );
}
