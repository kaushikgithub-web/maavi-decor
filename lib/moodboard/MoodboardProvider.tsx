'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react';
import type { MoodboardItem } from './types';

/**
 * THE MOODBOARD — §1.4.
 *
 * Not a wishlist. The tool a designer keeps open while they work, and the
 * reason a homeowner comes back. Available from every product, collection,
 * editorial image, customer home and journal entry — no exceptions.
 *
 * Persists to localStorage immediately, with no account required. §25 reads
 * this state and offers to send the board — the highest-intent conversion
 * moment on the page.
 */

const STORAGE_KEY = 'maavi:moodboard:v1';

type State = { items: MoodboardItem[]; hydrated: boolean };

type Action =
  | { type: 'hydrate'; items: MoodboardItem[] }
  | { type: 'add'; items: MoodboardItem[] }
  | { type: 'remove'; id: string }
  | { type: 'clear' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'hydrate':
      return { items: action.items, hydrated: true };
    case 'add': {
      const existing = new Set(state.items.map((i) => i.id));
      const fresh = action.items.filter((i) => !existing.has(i.id));
      if (!fresh.length) return state;
      // Newest first — the board reads as a working surface, not an archive.
      return { ...state, items: [...fresh, ...state.items] };
    }
    case 'remove':
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };
    case 'clear':
      return { ...state, items: [] };
    default:
      return state;
  }
}

interface MoodboardContextValue {
  items: MoodboardItem[];
  count: number;
  hydrated: boolean;
  isSaved: (id: string) => boolean;
  /** Accepts one item or a group — saving a room saves its objects together. */
  toggle: (item: MoodboardItem | MoodboardItem[], origin?: DOMRect) => void;
  remove: (id: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  /** Where the last save started, so the flying dot knows its origin. */
  lastOrigin: DOMRect | null;
}

const MoodboardContext = createContext<MoodboardContextValue | null>(null);

export function MoodboardProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [], hydrated: false });
  const [open, setOpen] = useState(false);
  const [lastOrigin, setLastOrigin] = useState<DOMRect | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      dispatch({ type: 'hydrate', items: raw ? (JSON.parse(raw) as MoodboardItem[]) : [] });
    } catch {
      dispatch({ type: 'hydrate', items: [] });
    }
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      /* quota or private mode — the board simply won't survive the session */
    }
  }, [state.items, state.hydrated]);

  // Scroll locking lives in SmoothScrollProvider, which reference-counts it and
  // also stops Lenis. Managing `overflow` here as well is how the page ended up
  // permanently frozen when two overlays overlapped.

  const isSaved = useCallback(
    (id: string) => state.items.some((i) => i.id === id),
    [state.items]
  );

  const toggle = useCallback(
    (input: MoodboardItem | MoodboardItem[], origin?: DOMRect) => {
      const list = Array.isArray(input) ? input : [input];
      if (!list.length) return;

      const allSaved = list.every((i) => state.items.some((s) => s.id === i.id));
      if (allSaved) {
        list.forEach((i) => dispatch({ type: 'remove', id: i.id }));
        return;
      }

      if (origin) setLastOrigin(origin);
      dispatch({ type: 'add', items: list });
    },
    [state.items]
  );

  const value = useMemo<MoodboardContextValue>(
    () => ({
      items: state.items,
      count: state.items.length,
      hydrated: state.hydrated,
      isSaved,
      toggle,
      remove: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
      open,
      setOpen,
      lastOrigin,
    }),
    [state.items, state.hydrated, isSaved, toggle, open, lastOrigin]
  );

  return <MoodboardContext.Provider value={value}>{children}</MoodboardContext.Provider>;
}

export function useMoodboard() {
  const ctx = useContext(MoodboardContext);
  if (!ctx) throw new Error('useMoodboard must be used inside <MoodboardProvider>');
  return ctx;
}
