import { HERO_COPY } from './hero.data';

/**
 * LAYER 5a — the top rule.
 *
 * Volume on the left, season on the right, a full-bleed hairline beneath. The
 * cheapest and most effective "expensive" signal available: it turns a viewport
 * into a spread.
 *
 * No mark here. The navigation carries it on every page and at every scroll
 * position, so repeating it one row down produced two logos stacked in the
 * top-left corner. The masthead states the issue instead — which is what a
 * masthead is for.
 */
export function HeroMeta() {
  return (
    <div className="relative z-20 pt-[calc(var(--nav-h)+clamp(0.75rem,2.6vh,2rem)+env(safe-area-inset-top))]">
      <div
        data-anim="meta"
        className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-4 opacity-0"
        style={{ transform: 'translateY(14px)' }}
      >
        <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage sm:text-label">
          {HERO_COPY.eyebrowLeft}
        </span>

        <span className="font-sans text-micro font-medium uppercase tracking-[0.2em] text-sage/70 sm:text-label">
          {HERO_COPY.eyebrowRight}
        </span>
      </div>

      {/* the rule draws left → right */}
      <div
        data-anim="rule-top"
        className="hairline h-px w-full origin-left"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
