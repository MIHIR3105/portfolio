import { useRef } from 'react';
import { workPeriods } from '../../data/education';
import { useInView } from '../../hooks/useInView';
import { monthsInclusive } from '../../lib/time';
import { Odometer } from '../ui/Odometer';

/**
 * "Building software professionally": the total of every work period in `workPeriods`,
 * recomputed from today's date on each visit, so it never needs editing while a job is ongoing.
 * The digits roll up like an odometer the first time the block scrolls into view.
 */
export function ExperienceCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useInView(ref, { threshold: 0.4 });

  const now = new Date();
  const totalMonths = workPeriods.reduce((sum, period) => sum + monthsInclusive(period.from, period.to, now), 0);
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  return (
    <div className="experience" ref={ref}>
      <p className="mono experience__label">Building software professionally</p>
      <p className="experience__value">
        <Odometer value={years} digits={1} active={isVisible} label={`${years} years`} />
        <span className="experience__unit mono">yrs</span>
        <Odometer value={months} digits={2} active={isVisible} label={`${months} months`} />
        <span className="experience__unit mono">mos</span>
      </p>
      <p className="mono experience__employers">{workPeriods.map((period) => period.org).join(' · ')}</p>
    </div>
  );
}
