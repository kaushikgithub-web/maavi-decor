import Image from 'next/image';
import Link from 'next/link';
import { Section } from '@/components/system/Section';
import { Aperture } from '@/components/system/Aperture';
import { SaveControl } from '@/components/moodboard/SaveControl';
import { Eyebrow, Hairline } from '@/components/system/editorial';
import { cn } from '@/lib/utils/cn';
import { STYLES } from './styles.data';

/**
 * §05 · SEVEN WAYS TO LIVE
 *
 * The second browse axis, for the visitor who thinks in aesthetics rather than
 * rooms. Also where the brand proves taste literacy — naming Japandi and Earthy
 * signals it knows the vocabulary.
 *
 * The first light-ground section on the page, and the first broken grid. No two
 * tiles share a size, and the voids between them fall on a diagonal from
 * lower-left to upper-right. Apertures open in that same diagonal order, 90ms
 * apart, so the reveal traces the composition rather than sweeping across it.
 *
 * Hover expands a tile 4% while its row contracts — the grid breathes. Nothing
 * floats, nothing lifts, nothing casts a shadow.
 */
export function SevenWaysToLive() {
  return (
    <Section index="05" id="seven-ways" ground="stone" label="Shop by style">
      <div className="pb-[clamp(3rem,9vh,6rem)] pt-[clamp(4rem,11vh,7rem)]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <Eyebrow index="05" tone="ink">
            Seven ways to live
          </Eyebrow>
          <span className="numeric font-sans text-micro font-medium uppercase tracking-[0.2em] text-ink/40">
            07
          </span>
        </div>
        <Hairline tone="ink" className="mt-4" />

        <div
          className={cn(
            'mt-[clamp(1.5rem,4vh,2.5rem)] grid gap-3 sm:gap-4',
            'grid-cols-2',
            'lg:h-[145vh] lg:max-h-[1240px] lg:grid-cols-12 lg:grid-rows-10 lg:gap-5'
          )}
        >
          {STYLES.map((style, i) => (
            <Aperture
              key={style.id}
              as="article"
              delay={i * 90}
              className={cn('group block overflow-hidden', style.mobileRatio, 'lg:aspect-auto', style.area)}
            >
              <Link href={style.href} data-cursor="media" className="relative block h-full w-full">
                <Image
                  src={style.src}
                  alt={style.alt}
                  fill
                  placeholder="blur"
                  quality={78}
                  sizes="(min-width: 1024px) 40vw, 50vw"
                  style={{ objectPosition: style.position }}
                  className="object-cover transition-transform duration-[900ms] ease-editorial group-hover:scale-[1.04]"
                />

                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(5,31,32,0.78) 0%, rgba(5,31,32,0.28) 30%, rgba(5,31,32,0) 58%)',
                  }}
                />

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <h3 className="font-display text-[clamp(1.25rem,2vw,1.875rem)] font-light leading-none text-mist">
                    {style.name}
                  </h3>
                  <p className="mt-2 font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/75">
                    {style.descriptor}
                  </p>
                </div>
              </Link>

              {/* Present but recessive. On touch it has to be visible to be
                  reachable; on desktop it waits for intent so seven SAVE labels
                  don't compete with seven style names. */}
              <div className="absolute right-4 top-4 z-10 opacity-70 transition-opacity duration-500 ease-ui sm:right-5 sm:top-5 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100">
                <SaveControl
                  item={{
                    id: `style:${style.id}`,
                    kind: 'style',
                    name: style.name,
                    meta: style.descriptor,
                    image: style.src.src,
                    href: style.href,
                  }}
                  className="text-mist/75 hover:text-mist"
                />
              </div>
            </Aperture>
          ))}
        </div>
      </div>
    </Section>
  );
}
