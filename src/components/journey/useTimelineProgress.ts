import { useEffect, type RefObject } from 'react';

/** Fraction of the viewport height where the "you are here" line sits while reading the timeline. */
const READING_LINE = 0.62;

/**
 * Drives the timeline from one rAF-throttled scroll listener, without React re-renders:
 *  - the plum rail fills down to the reading line
 *  - each milestone node lights up (`.is-reached` on its milestone) at the moment the fill touches it
 *
 * Node positions are measured once (and again whenever the timeline resizes), so a scroll tick
 * only does arithmetic and one compositor-only `transform` write. Nothing is read from the layout
 * while scrolling, which is what keeps the section smooth.
 */
export function useTimelineProgress(timelineRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const railFill = timeline.querySelector<HTMLElement>('.timeline__rail i');
    const milestones = Array.from(timeline.querySelectorAll<HTMLElement>('[data-milestone]'));

    let timelineTop = 0; // document-space top of the timeline
    let timelineHeight = 1;
    let nodeCenters: number[] = []; // each node's centre, measured from the timeline's top
    const reached: boolean[] = milestones.map(() => false);
    let frameRequested = false;

    const measure = () => {
      timelineTop = timeline.getBoundingClientRect().top + window.scrollY;
      timelineHeight = Math.max(1, timeline.offsetHeight);
      // offsetTop ignores transforms, so the entrance animation cannot skew the measurement.
      nodeCenters = milestones.map((milestone) => {
        const node = milestone.querySelector<HTMLElement>('.milestone__node');
        return milestone.offsetTop + (node ? node.offsetTop + node.offsetHeight / 2 : 0);
      });
      update();
    };

    const update = () => {
      frameRequested = false;
      const lineFromTop = window.scrollY + window.innerHeight * READING_LINE - timelineTop;
      const progress = Math.min(1, Math.max(0, lineFromTop / timelineHeight));
      if (railFill) railFill.style.transform = `scaleY(${progress.toFixed(4)})`;

      milestones.forEach((milestone, i) => {
        const isReached = nodeCenters[i] <= lineFromTop;
        if (isReached === reached[i]) return;
        reached[i] = isReached;
        milestone.classList.toggle('is-reached', isReached);
      });
    };

    const requestUpdate = () => {
      if (frameRequested) return;
      frameRequested = true;
      requestAnimationFrame(update);
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(timeline);
    window.addEventListener('scroll', requestUpdate, { passive: true });
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('scroll', requestUpdate);
    };
  }, [timelineRef]);
}
