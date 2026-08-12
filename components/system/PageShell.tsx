import Link from 'next/link';
import { Eyebrow, Hairline } from './editorial';

interface PageShellProps {
  index: string;
  eyebrow: string;
  title: string;
  lede: string;
  /** Where this page sends you while it is still being built. */
  links?: { label: string; href: string }[];
  children?: React.ReactNode;
}

/**
 * The interior-page scaffold.
 *
 * Every route the homepage links to resolves to a considered page rather than a
 * browser error. A luxury brand that 404s on its own navigation has undone the
 * homepage's work in one click — so these are designed, not stubbed, and they
 * carry the same margins, type scale and hairlines as the sections above them.
 *
 * They fill in with real content section by section; the shell does not change.
 */
export function PageShell({ index, eyebrow, title, lede, links, children }: PageShellProps) {
  return (
    <main id="main" className="grain relative min-h-screen bg-ink">
      <div className="mx-auto w-full max-w-[1680px] px-[var(--spacing-margin)] pb-[clamp(5rem,14vh,9rem)] pt-[clamp(9rem,20vh,13rem)]">
        <div className="grid grid-cols-12">
          <div className="col-span-12 lg:col-span-8 lg:col-start-3">
            <Eyebrow index={index}>{eyebrow}</Eyebrow>

            <h1 className="mt-[clamp(1.5rem,5vh,3rem)] font-display text-statement font-light text-mist">
              {title}
            </h1>

            <p className="mt-[clamp(1.25rem,4vh,2rem)] max-w-[52ch] font-sans text-lede font-light text-mist/72">
              {lede}
            </p>

            <Hairline className="mt-[clamp(2.5rem,7vh,4rem)]" />

            <p className="mt-5 font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/55">
              In production · Autumn · Winter MMXXVI
            </p>

            {links && links.length > 0 && (
              <ul className="mt-[clamp(2rem,6vh,3.5rem)] flex flex-wrap gap-x-10 gap-y-4">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      data-cursor="link"
                      className="group relative inline-block font-sans text-micro font-medium uppercase tracking-[0.18em] text-mist"
                    >
                      {link.label}
                      <span className="absolute -bottom-1.5 left-0 block h-px w-full origin-left bg-sage transition-transform duration-500 ease-ui group-hover:scale-x-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
