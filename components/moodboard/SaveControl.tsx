'use client';

import { useCallback, useRef } from 'react';
import { cn } from '@/lib/utils/cn';
import { useMoodboard } from '@/lib/moodboard/MoodboardProvider';
import type { MoodboardItem } from '@/lib/moodboard/types';

interface SaveControlProps {
  item: MoodboardItem | MoodboardItem[];
  /** Copy shown when unsaved. Groups override it — "Save this room". */
  label?: string;
  savedLabel?: string;
  className?: string;
}

/**
 * The save affordance — §1.4.
 *
 * A word on a hairline, not a heart, not a bookmark, not a plus in a circle.
 * Iconography here would read as app UI; the whole system is built on
 * typography and rules, so saving is a word too.
 *
 * Reports its own rect on activation so the flying dot knows where it started.
 */
export function SaveControl({
  item,
  label = 'Save',
  savedLabel = 'Saved',
  className,
}: SaveControlProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const { toggle, isSaved } = useMoodboard();

  const list = Array.isArray(item) ? item : [item];
  const saved = list.length > 0 && list.every((i) => isSaved(i.id));

  const onClick = useCallback(
    (event: React.MouseEvent) => {
      event.preventDefault();
      event.stopPropagation();
      toggle(item, ref.current?.getBoundingClientRect());
    },
    [item, toggle]
  );

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-pressed={saved}
      className={cn(
        'group/save inline-flex items-center gap-2 font-sans text-micro font-medium uppercase',
        'transition-colors duration-[320ms] ease-ui',
        saved ? 'text-mist' : 'text-sage/70 hover:text-sage',
        className
      )}
    >
      <span className="relative block">
        {saved ? savedLabel : label}
        <span
          className={cn(
            'absolute -bottom-1 left-0 block h-px w-full origin-left bg-current transition-transform duration-500 ease-ui',
            saved ? 'scale-x-100' : 'scale-x-0 group-hover/save:scale-x-100'
          )}
        />
      </span>
    </button>
  );
}
