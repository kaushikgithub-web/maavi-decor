'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';

type Variant = 'primary' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  href?: string;
  icon?: React.ReactNode;
  /** Caption shown inside the expanded custom cursor. */
  'data-cursor-label'?: string;
}

/**
 * Two variants, one interaction.
 *
 * Hover is a ground wipe rising from the bottom edge over 420ms — the same
 * gesture as the image mask reveals, so the whole page shares one idea of how
 * things appear. No shadow, no glow, no gradient, no scale. 8px radius; the
 * only rounded corners in the composition, which is what marks them as
 * the only clickable objects.
 */
export const Button = forwardRef<HTMLButtonElement & HTMLAnchorElement, ButtonProps>(
  function Button({ variant = 'primary', href, icon, className, children, ...props }, ref) {
    const isPrimary = variant === 'primary';

    const shell = cn(
      'group relative inline-flex select-none items-center justify-center gap-3 overflow-hidden rounded-lg',
      'h-12 px-7 sm:h-[52px] sm:px-9',
      'font-sans text-[11px] font-medium uppercase tracking-[0.18em]',
      'transition-colors duration-[420ms] ease-editorial',
      isPrimary
        ? 'bg-mist text-ink'
        : 'border border-sage/35 text-mist hover:border-sage hover:text-ink',
      className
    );

    const content = (
      <>
        {/* the wipe */}
        <span
          aria-hidden
          className={cn(
            'absolute inset-0 z-0 translate-y-full transition-transform duration-[420ms] ease-editorial group-hover:translate-y-0',
            isPrimary ? 'bg-sage' : 'bg-mist'
          )}
        />
        <span className="relative z-10 flex items-center gap-3 whitespace-nowrap">
          {icon}
          {children}
        </span>
      </>
    );

    if (href) {
      return (
        <a
          ref={ref}
          href={href}
          data-cursor="link"
          className={shell}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </a>
      );
    }

    return (
      <button ref={ref} type="button" data-cursor="link" className={shell} {...props}>
        {content}
      </button>
    );
  }
);

/** 1.25px stroke, 20px box. Matches the icon system — never a library default. */
export function PlayGlyph() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden
      className="shrink-0"
    >
      <path
        d="M4 2.5 11 7l-7 4.5V2.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}
