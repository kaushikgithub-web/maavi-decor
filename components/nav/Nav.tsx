'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import logoMark from '@/app/assets/hero/logo/logo.png';
import { cn } from '@/lib/utils/cn';
import { useMoodboard } from '@/lib/moodboard/MoodboardProvider';
import { BagMark } from '@/components/ui/BagMark';
import { MenuOverlay } from './MenuOverlay';
import { SearchOverlay } from './SearchOverlay';

/**
 * Real routes, not homepage anchors.
 *
 * These pointed at `#six-rooms`, `#where-do-you-begin` etc., so the primary
 * navigation scrolled the homepage instead of opening a page — Collections
 * never reached /collections at all.
 */
const LINKS = [
  { label: 'Rooms', href: '/rooms' },
  { label: 'Collections', href: '/collections' },
  { label: 'Journal', href: '/journal' },
  { label: 'Studio', href: '/studio' },
];

/**
 * Navigation — §2.1.
 *
 * Transparent over the hero. Returns on scroll-up with a ground and a bottom
 * hairline; leaves on scroll-down. It is not a menu bar, it is a way of moving
 * through a building — so it stays out of the way until asked for.
 */
export function Nav() {
  const [visible, setVisible] = useState(true);
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const lastY = useRef(0);
  const { count, setOpen: setBoardOpen } = useMoodboard();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const goingDown = y > lastY.current;

      setSolid(y > window.innerHeight * 0.85);
      // Ignore rubber-banding and sub-pixel jitter.
      if (Math.abs(y - lastY.current) > 6) setVisible(!goingDown || y < 80);
      lastY.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[110] transition-[transform,background-color,border-color] duration-500 ease-editorial',
          visible ? 'translate-y-0' : '-translate-y-full',
          solid ? 'border-b border-sage/20 bg-ink/92 backdrop-blur-[2px]' : 'border-b border-transparent'
        )}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-[var(--nav-h)] w-full max-w-[1680px] items-center justify-between gap-6 px-[var(--spacing-margin)]"
        >
          <Link href="/" aria-label="Maavi Decor — home" className="relative block h-9 w-9 shrink-0 sm:h-10 sm:w-10">
            <Image src={logoMark} alt="" fill sizes="40px" priority className="object-contain" />
          </Link>

          <ul className="hidden items-center gap-10 lg:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  data-cursor="link"
                  className="group relative block font-sans text-[0.75rem] font-medium uppercase tracking-[0.14em] text-mist/80 transition-[color,letter-spacing] duration-500 ease-ui hover:tracking-[0.16em] hover:text-mist"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 block h-px w-full origin-left scale-x-0 bg-sage transition-transform duration-500 ease-ui group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5 sm:gap-7">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              data-cursor="link"
              className="font-sans text-micro font-medium uppercase tracking-[0.18em] text-mist/80 transition-colors duration-300 hover:text-mist"
            >
              Search
            </button>

            <button
              type="button"
              onClick={() => setBoardOpen(true)}
              data-cursor="link"
              aria-label={`Moodboard, ${count} saved`}
              className="flex items-center gap-2 font-sans text-micro font-medium uppercase tracking-[0.18em] text-mist/80 transition-colors duration-300 hover:text-mist"
            >
              <span className="hidden sm:inline">Moodboard</span>
              <span className="sm:hidden">Board</span>
              <span
                data-moodboard-counter
                className="numeric inline-block min-w-[1.25em] text-center text-sage"
              >
                {String(count).padStart(2, '0')}
              </span>
            </button>

            <Link
              href="/bag"
              data-cursor="link"
              aria-label="Bag"
              className="flex items-center gap-2 font-sans text-micro font-medium uppercase tracking-[0.18em] text-mist/80 transition-colors duration-300 hover:text-mist"
            >
              {/* The mark redraws on mount and on every count change — a bag
                  being picked up, once, never looping. */}
              <BagMark size={16} trigger={count} />
              <span className="hidden sm:inline">Bag</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-5 w-6 flex-col justify-center gap-[5px] lg:hidden"
            >
              <span className="block h-px w-full bg-mist" />
              <span className="block h-px w-full bg-mist" />
            </button>
          </div>
        </nav>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} links={LINKS} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
