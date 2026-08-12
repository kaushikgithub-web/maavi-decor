'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/utils/cn';

/**
 * An image that occupies its frame from the first paint.
 *
 * A flat tonal block holds the space while the file loads, then the image
 * cross-fades over it in 500ms. No shimmer sweep, no glow, no shadow — the
 * placeholder is the same material as the page, one value lighter.
 *
 * Parent must be `relative` and carry the aspect ratio.
 */
export function MediaImage({
  className,
  onLoad,
  ...props
}: Omit<ImageProps, 'placeholder'> & { className?: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <span aria-hidden className="skeleton absolute inset-0 block" />}
      <Image
        {...props}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        // A missing file must never leave a pulsing block on screen forever.
        onError={() => setLoaded(true)}
        className={cn(
          'transition-opacity duration-500 ease-editorial',
          loaded ? 'opacity-100' : 'opacity-0',
          className
        )}
      />
    </>
  );
}
