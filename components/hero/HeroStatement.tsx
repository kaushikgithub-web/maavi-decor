import { Button, PlayGlyph } from '@/components/ui/Button';
import { HERO_COPY } from './hero.data';

/**
 * LAYER 3 — the type.
 *
 * Everything sits in the left column, inside the heavy end of the scrim, so the
 * right two-thirds of the photograph stay untouched. The room is the hero; this
 * is the caption to it.
 *
 * Two hand-set lines, not three, and not SplitType. Display type at this size
 * must break at a chosen point, and SplitType re-splits on every resize — a
 * visible reflow flash and a CLS liability. Masked lines give identical motion
 * with zero layout risk.
 *
 * Vertical rhythm is vh-scaled, so the block compresses gracefully on a 720px
 * laptop instead of colliding with the closing rule.
 *
 * The type never moves with the pointer. Moving text is a toy tell and it hurts
 * legibility.
 */
export function HeroStatement() {
  return (
    <div className="w-full max-w-[42rem] lg:max-w-[58%] xl:max-w-[54%]">
      {/* The volume line moved up into the masthead (§HeroMeta) — it belongs
          beside the season, not stacked above the headline. */}
      <h1 className="font-display text-display font-light text-mist">
        {HERO_COPY.headline.map((line, i) => (
          <span
            key={i}
            className="block overflow-hidden pb-[0.14em] [&:not(:last-child)]:-mb-[0.1em]"
          >
            <span
              data-anim-line
              className="block will-change-transform"
              style={{ transform: 'translateY(112%)' }}
            >
              {line.map((run, j) =>
                run.i ? (
                  <em key={j} className="font-light italic text-mist/90">
                    {run.t}
                  </em>
                ) : (
                  <span key={j}>{run.t}</span>
                )
              )}
            </span>
          </span>
        ))}
      </h1>

      {/* short rule — anchors the CTA to the thought instead of floating it */}
      <div
        data-anim="rule-lede"
        className="mt-[clamp(1.1rem,3.2vh,2.25rem)] h-px w-14 origin-left bg-sage/60 sm:w-20"
        style={{ transform: 'scaleX(0)' }}
      />

      <p
        data-anim="lede"
        className="mt-[clamp(0.85rem,2.4vh,1.5rem)] max-w-[44ch] font-sans text-lede font-light text-mist/75 opacity-0"
        style={{ transform: 'translateY(16px)' }}
      >
        {HERO_COPY.lede}
      </p>

      <div className="mt-[clamp(1.25rem,3.6vh,2.5rem)] flex flex-wrap items-center gap-3 sm:gap-4">
        <span
          data-anim="cta"
          className="inline-block opacity-0"
          style={{ transform: 'translateY(18px)' }}
        >
          <Button variant="primary" href={HERO_COPY.primaryCta.href}>
            {HERO_COPY.primaryCta.label}
          </Button>
        </span>

        <span
          data-anim="cta"
          className="inline-block opacity-0"
          style={{ transform: 'translateY(18px)' }}
        >
          {/* No cursor label here: the expanded PLAY disc read as a badge stuck
              to the pointer rather than a refinement. The cursor still tightens
              over the button; it just says nothing. */}
          <Button variant="ghost" href={HERO_COPY.secondaryCta.href} icon={<PlayGlyph />}>
            {HERO_COPY.secondaryCta.label}
          </Button>
        </span>
      </div>
    </div>
  );
}
