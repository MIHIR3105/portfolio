import { useSyncExternalStore } from 'react';

/** Three intentional layouts, not one design shrunk: phone (app-like), tablet, desktop. */
export type Viewport = 'mobile' | 'tablet' | 'desktop';

const MOBILE = '(max-width: 719px)';
const DESKTOP = '(min-width: 1100px)';

function snapshot(): Viewport {
  if (typeof window === 'undefined') return 'desktop';
  if (window.matchMedia(MOBILE).matches) return 'mobile';
  if (window.matchMedia(DESKTOP).matches) return 'desktop';
  return 'tablet';
}

function subscribe(cb: () => void) {
  const queries = [window.matchMedia(MOBILE), window.matchMedia(DESKTOP)];
  queries.forEach((q) => q.addEventListener('change', cb));
  return () => queries.forEach((q) => q.removeEventListener('change', cb));
}

export function useViewport(): Viewport {
  return useSyncExternalStore(subscribe, snapshot, () => 'desktop');
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    (cb) => {
      const q = window.matchMedia('(prefers-reduced-motion: reduce)');
      q.addEventListener('change', cb);
      return () => q.removeEventListener('change', cb);
    },
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false,
  );
}

/** True for mouse/trackpad users. Touch devices skip hover-only effects. */
export function useFinePointer(): boolean {
  return useSyncExternalStore(
    (cb) => {
      const q = window.matchMedia('(hover: hover) and (pointer: fine)');
      q.addEventListener('change', cb);
      return () => q.removeEventListener('change', cb);
    },
    () => window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    () => false,
  );
}
