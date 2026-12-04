import { useEffect } from 'react';

/** Page scrolled past this many pixels: the header gains its background. */
const SCROLLED_THRESHOLD = 8;
/** Header only hides on downward scroll after the first screen, so it never vanishes at the top. */
const HEADER_HIDE_AFTER = 480;

/**
 * One passive, rAF-throttled scroll listener for page-level effects:
 *  - the top progress bar, moved with a transform directly on its element (no style recalculation)
 *  - `data-scrolled` and `data-header-hidden` on <html>, written only when they actually change
 *
 * Nothing here triggers a React re-render.
 */
export function useScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const progressBar = document.querySelector<HTMLElement>('.scroll-progress');
    let lastScrollY = window.scrollY;
    let frameRequested = false;

    const setFlag = (name: 'scrolled' | 'headerHidden', value: boolean) => {
      const next = String(value);
      if (root.dataset[name] !== next) root.dataset[name] = next;
    };

    const update = () => {
      frameRequested = false;
      const y = window.scrollY;
      const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
      if (progressBar) progressBar.style.transform = `scaleX(${(y / maxScroll).toFixed(4)})`;
      setFlag('scrolled', y > SCROLLED_THRESHOLD);
      setFlag('headerHidden', y > lastScrollY && y > HEADER_HIDE_AFTER);
      lastScrollY = y;
    };

    const requestUpdate = () => {
      if (frameRequested) return;
      frameRequested = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);
}
