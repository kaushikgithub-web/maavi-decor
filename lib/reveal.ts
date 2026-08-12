'use client';

/**
 * The single handshake between the preloader and the page beneath it.
 *
 * The hero's entry sequence must not play behind a covered screen, and the
 * preloader must not lift on a hero that has not been told to start. A module
 * flag rather than a bare event listener, so a late-mounting subscriber still
 * fires — the alternative silently loses the signal and leaves the hero blank.
 */

const EVENT = 'maavi:reveal';

let revealed = false;

export function markRevealed() {
  if (revealed) return;
  revealed = true;
  window.dispatchEvent(new Event(EVENT));
}

export function hasRevealed() {
  return revealed;
}

export function onReveal(callback: () => void) {
  if (revealed) {
    callback();
    return () => undefined;
  }
  window.addEventListener(EVENT, callback, { once: true });
  return () => window.removeEventListener(EVENT, callback);
}
