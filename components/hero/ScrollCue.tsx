import { HERO_COPY } from './hero.data';

/**
 * LAYER 5b — the bottom rule.
 *
 * A hairline, a scroll cue on the left, a signature on the right. The two
 * horizontal rules (this and the meta rule) frame the composition and give the
 * negative space between them an edge to be measured against — without them,
 * whitespace reads as empty rather than intentional.
 *
 * The cue is STATIC: a short filled segment on a hairline track, no travelling
 * marker, no bounce, no loop. Nothing on this page moves unless the user moves
 * it. Re-animating it is a one-line change if that is ever wanted.
 */
export function ScrollCue() {
  return (
    <div className="relative z-20 pb-[max(3vh,env(safe-area-inset-bottom))]">
      <div
        data-anim="rule-bottom"
        className="hairline h-px w-full origin-right"
        style={{ transform: 'scaleX(0)' }}
      />

      <div
        data-anim="scroll-cue"
        className="mt-4 flex items-center justify-between gap-6 opacity-0 lg:mt-5"
      >
        <span className="flex items-center gap-3 lg:gap-4">
          <span aria-hidden className="relative block h-px w-10 bg-sage/25 lg:w-14">
            <span className="absolute inset-y-0 left-0 block w-4 bg-mist lg:w-5" />
          </span>
          <span className="font-sans text-micro font-medium uppercase text-sage">
            {HERO_COPY.scrollCue}
          </span>
        </span>

        <span className="whitespace-nowrap font-sans text-micro font-medium uppercase text-sage/55">
          {HERO_COPY.signature}
        </span>
      </div>
    </div>
  );
}
