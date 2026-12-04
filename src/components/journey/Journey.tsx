import { useEffect, useRef, useState } from 'react';
import { journey } from '../../data/journey';
import { useViewport } from '../../hooks/useViewport';
import { Reveal } from '../ui/Reveal';
import { MilestoneItem } from './Milestone';
import { YearScrubber } from './YearScrubber';
import { WhatsNext } from './WhatsNext';
import { JourneyCalendar } from './JourneyCalendar';
import { SinceCounter } from './SinceCounter';
import { BeyondDegrees } from './BeyondDegrees';
import { useTimelineProgress } from './useTimelineProgress';
import './journey.css';

/**
 * The signature section. One data set, three compositions:
 *   desktop: centred rail, alternating sides, oversized year type behind each illustration
 *   tablet:  rail on the left, illustration and story side by side
 *   phone:   single column with a sticky year scrubber and collapsible detail
 */
export function Journey() {
  const viewport = useViewport();
  const ref = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState(journey[0].id);
  useTimelineProgress(ref);

  useEffect(() => {
    if (viewport !== 'mobile') return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-milestone]'));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id.replace('milestone-', ''))),
      { rootMargin: '-35% 0px -55% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [viewport]);

  return (
    <section id="journey" className="journey" aria-labelledby="journey-title">
      <div className="wrap">
        <div className="journey__head">
          <div className="journey__lead">
            <Reveal className="eyebrow">02 — Journey</Reveal>
            <Reveal as="h2" id="journey-title">
              The journey.
              <br />
              <em>Every year tells a story.</em>
            </Reveal>
            <Reveal as="p" className="journey__intro" delay={120}>
              Short version first: school and work, month by month. The longer story is just below.
            </Reveal>
          </div>
          <Reveal className="journey__summary" delay={80}>
            <JourneyCalendar />
            <SinceCounter />
          </Reveal>
        </div>

        {viewport === 'mobile' && <YearScrubber items={journey} activeId={activeId} />}

        <div className="timeline" ref={ref} data-layout={viewport === 'desktop' ? 'center' : viewport === 'tablet' ? 'side' : 'stack'}>
          <div className="timeline__rail" aria-hidden="true">
            <i />
          </div>
          {journey.map((m, i) => (
            <MilestoneItem key={m.id} m={m} index={i} collapsible={viewport === 'mobile'} />
          ))}
        </div>

        <BeyondDegrees />
        <WhatsNext />
      </div>
    </section>
  );
}
