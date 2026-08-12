'use client';

import { useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { useIsomorphicLayoutEffect } from '@/lib/hooks/useIsomorphicLayoutEffect';
import { Section } from '@/components/system/Section';
import { ProductRail } from '@/components/commerce/ProductRail';
import { Eyebrow, Hairline } from '@/components/system/editorial';
import { DEHLEEZ } from './dehleez.data';
import { byMaterial } from '@/lib/products';
import { prefersReducedMotion } from '@/lib/motion';
import { cn } from '@/lib/utils/cn';

/**
 * §02 · DEHLEEZ — THE THRESHOLD
 *
 * The first act of restraint. After a photographic hero, near-emptiness is the
 * most expensive thing we can show. This section converts the visitor's posture
 * from browsing to reading, and it is the only screen on the site — with §25 —
 * that carries no photography at all. It works precisely because it is rare.
 *
 * Motion: the statement resolves WORD BY WORD on scroll position, 32% → 100%
 * opacity as each word crosses the reading line. The reader's own scroll speed
 * sets the pace. Unpinned — the page never takes the scroll away from them.
 */
export function Dehleez() {
  const root = useRef<HTMLDivElement>(null);
  const [activeMaterial, setActiveMaterial] = useState<string>(DEHLEEZ.materials[0].name);
  const materialProducts = byMaterial(activeMaterial);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('[data-word]');
      if (!words.length) return;

      if (prefersReducedMotion()) {
        gsap.set(words, { opacity: 1 });
        gsap.set('[data-anim="threshold"]', { autoAlpha: 1, y: 0 });
        gsap.set('[data-anim="rule"]', { scaleX: 1 });
        return;
      }

      // The window must CLOSE while the statement is still comfortably on
      // screen. Ending on the section's bottom edge finishes the reveal after
      // the statement has already scrolled away — the reader never sees it lit.
      gsap.to(words, {
        opacity: 1,
        ease: 'none',
        stagger: 0.5,
        scrollTrigger: {
          trigger: root.current,
          start: 'top 82%',
          end: 'top 18%',
          scrub: 0.5,
        },
      });

      gsap.fromTo(
        '[data-anim="threshold"]',
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.0,
          ease: 'expo.out',
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: 'top 62%' },
        }
      );

      gsap.fromTo(
        '[data-anim="rule"]',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.3,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        }
      );
    }, root);

    // No refresh() on teardown — recomputing every trigger while another
    // section is mounting is what made scrolling jump.
    return () => ctx.revert();
  }, []);

  return (
    <Section index="02" id="dehleez" ground="ink" label="On making a home">
      <div
        ref={root}
        className="relative grid grid-cols-12 py-[clamp(6rem,18vh,14rem)]"
      >
        {/* Off-centre, never centred — the column starts at 3 of 12 on desktop. */}
        <div className="col-span-12 lg:col-span-7 lg:col-start-3">
          {/* The numeral belongs to the margin on desktop and to the eyebrow on
              mobile — never to both, or it reads as a mistake. */}
          <Eyebrow index="02" data-anim="threshold" className="[&>.numeric]:lg:hidden">
            {DEHLEEZ.eyebrow}
          </Eyebrow>

          <h2 className="mt-[clamp(2rem,7vh,4rem)] font-display text-statement font-light text-mist">
            {DEHLEEZ.statement.map((line, lineIndex) => (
              <span key={lineIndex} className="block">
                {line.map((word, wordIndex) => (
                  <span
                    key={`${lineIndex}-${wordIndex}`}
                    data-word
                    className="inline-block opacity-[0.32] will-change-[opacity]"
                  >
                    {word.italic ? <em className="font-light italic">{word.text}</em> : word.text}
                    {wordIndex < line.length - 1 && ' '}
                  </span>
                ))}
              </span>
            ))}
          </h2>

          <div data-anim="rule" className="mt-[clamp(2.5rem,8vh,4.5rem)] origin-left">
            <Hairline />
          </div>

          <div className="mt-[clamp(1.75rem,5vh,3rem)] grid gap-8 sm:grid-cols-2 sm:gap-12">
            {DEHLEEZ.body.map((paragraph, i) => (
              <p
                key={i}
                data-anim="threshold"
                className="max-w-[46ch] font-sans text-lede font-light text-mist/72 opacity-0"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <a
            href={DEHLEEZ.link.href}
            data-anim="threshold"
            data-cursor="link"
            className="group mt-[clamp(2rem,6vh,3.5rem)] inline-block font-sans text-micro font-medium uppercase tracking-[0.18em] text-sage opacity-0 transition-colors duration-500 hover:text-mist"
          >
            {DEHLEEZ.link.label}
            <span className="mt-2 block h-px w-full origin-left scale-x-100 bg-current transition-transform duration-500 ease-ui group-hover:scale-x-0" />
          </a>
        </div>

        {/* The materials masthead. Substance, not ornament — the whole Indian
            identity stated in six lines and no photography. */}
        <div className="col-span-12 mt-[clamp(3.5rem,10vh,6rem)] lg:col-span-10 lg:col-start-3">
          <div data-anim="threshold" className="flex items-baseline justify-between gap-6 opacity-0">
            <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/60">
              {DEHLEEZ.materialsLabel}
            </span>
            <span className="numeric font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/35">
              {String(DEHLEEZ.materials.length).padStart(2, '0')}
            </span>
          </div>

          {/* The index is the filter. Choosing a material re-composes the rail
              below it, so the masthead does something rather than just listing. */}
          <ul className="mt-5 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {DEHLEEZ.materials.map((material) => {
              const isActive = material.name === activeMaterial;
              return (
                <li key={material.name} data-anim="threshold" className="opacity-0">
                  <button
                    type="button"
                    onClick={() => setActiveMaterial(material.name)}
                    aria-current={isActive}
                    data-cursor="link"
                    className="flex w-full items-baseline justify-between gap-4 border-t border-sage/15 py-4 text-left"
                  >
                    <span
                      className={cn(
                        'font-display text-[1.125rem] font-light leading-none transition-opacity duration-500 ease-editorial',
                        isActive ? 'text-mist opacity-100' : 'text-mist opacity-55 hover:opacity-85'
                      )}
                    >
                      {material.name}
                    </span>
                    <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/55">
                      {material.place}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Made in that material. The section's one concession to commerce, and
            it is earned: the visitor has just been told what we work in. */}
        <div className="col-span-12 mt-[clamp(2rem,6vh,3.5rem)]">
          <div className="mb-5 flex items-baseline justify-between gap-6">
            <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/60">
              Made in {activeMaterial.toLowerCase()}
            </span>
            <span className="numeric font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/35">
              {String(materialProducts.length).padStart(2, '0')}
            </span>
          </div>

          <ProductRail
            key={activeMaterial}
            products={materialProducts}
            label={`Objects in ${activeMaterial}`}
            bleed={false}
          />
        </div>

        {/* The margin numeral. Desktop only — on mobile the eyebrow carries it. */}
        <span
          aria-hidden
          className="numeric absolute left-0 top-[clamp(6rem,18vh,14rem)] hidden font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/40 lg:block"
        >
          02 —
        </span>
      </div>
    </Section>
  );
}
