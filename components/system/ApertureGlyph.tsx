import { cn } from '@/lib/utils/cn';

/**
 * The 14px mark of the arch-topped rectangle. It is the site's only icon that
 * carries meaning: wherever it appears, something opens.
 *
 * 1.25px stroke, no fill, no shadow. Drawn, not licensed.
 */
export function ApertureGlyph({ className, size = 14 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden
      className={cn('shrink-0', className)}
    >
      {/* arch-topped rectangle: semicircular head on straight jambs */}
      <path
        d="M2 13V5.5a5 5 0 0 1 10 0V13"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="square"
      />
      <path d="M7 6.5v4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="square" />
    </svg>
  );
}
