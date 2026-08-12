'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { useScrollLock } from '@/components/providers/SmoothScrollProvider';
import { cn } from '@/lib/utils/cn';

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
}

/**
 * The menu — §2.1.
 *
 * Full-screen, opening through the aperture. Never a dropdown: a dropdown is a
 * control, and this site moves through doorways.
 */
export function MenuOverlay({ open, onClose, links }: MenuOverlayProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div
      ref={panelRef}
      role={open ? 'dialog' : undefined}
      aria-modal={open || undefined}
      aria-hidden={!open || undefined}
      inert={!open}
      aria-label="Menu"
      className={cn(
        'aperture fixed inset-0 z-[160] flex flex-col bg-ink',
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      )}
      data-aperture={open ? 'open' : 'closed'}
      style={
        {
          '--ap-duration': '760ms',
          transition: `--ap-inset 760ms var(--ease-aperture), --ap-radius 760ms var(--ease-aperture), opacity 500ms var(${
            open ? '--ease-aperture' : '--ease-aperture-reverse'
          })`,
        } as React.CSSProperties
      }
    >
      <div className="flex h-[68px] items-center justify-end px-[var(--spacing-margin)] sm:h-[76px]">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="font-sans text-micro font-medium uppercase tracking-[0.18em] text-sage transition-colors duration-300 hover:text-mist"
        >
          Close
        </button>
      </div>

      <nav aria-label="Menu" className="flex flex-1 flex-col justify-center px-[var(--spacing-margin)]">
        <ul>
          {links.map((link, i) => (
            <li key={link.href} className="overflow-hidden border-b border-sage/15 last:border-b-0">
              <Link
                href={link.href}
                onClick={onClose}
                className="block py-5 font-display text-[clamp(2rem,9vw,3.25rem)] font-light leading-none text-mist transition-opacity duration-500 ease-ui"
                style={{ transitionDelay: open ? `${120 + i * 70}ms` : '0ms' }}
              >
                <span className="numeric mr-4 align-middle font-sans text-micro tracking-[0.2em] text-sage/45">
                  0{i + 1}
                </span>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center justify-between gap-6 px-[var(--spacing-margin)] pb-8">
        <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/55">
          Handcrafted in India
        </span>
        <Link
          href="/bag"
          onClick={onClose}
          className="font-sans text-micro font-medium uppercase tracking-[0.18em] text-mist"
        >
          Bag
        </Link>
      </div>
    </div>
  );
}
