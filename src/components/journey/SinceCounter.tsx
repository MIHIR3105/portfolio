import { useRef } from 'react';
import { firstDayOfStudy } from '../../data/education';
import { useInView } from '../../hooks/useInView';
import { useNow } from '../../hooks/useNow';
import { Odometer, TickGroup } from '../ui/Odometer';

const SECONDS_PER_DAY = 86_400;
const twoDigits = (n: number) => String(n).padStart(2, '0');

/**
 * Live "time since day one" readout. The day count rolls up like an odometer the first time it
 * scrolls into view; hours, minutes and seconds then tick every second.
 * Always computed from the current time, never hard-coded.
 */
export function SinceCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useInView(ref, { threshold: 0.4 });
  const now = useNow(1000);

  const [startYear, startMonth] = firstDayOfStudy;
  const start = new Date(startYear, startMonth - 1, 1);
  const elapsed = Math.max(0, Math.floor((now.getTime() - start.getTime()) / 1000));
  const days = Math.floor(elapsed / SECONDS_PER_DAY);
  const hours = Math.floor(elapsed / 3600) % 24;
  const minutes = Math.floor(elapsed / 60) % 60;
  const seconds = elapsed % 60;
  const startLabel = start.toLocaleDateString('en-CA', { month: 'short', year: 'numeric' });

  return (
    <div className="since-counter" ref={ref}>
      <p className="since-counter__caption">
        <span className="since-counter__title">Time spent in computing</span>
        <span className="mono since-counter__date">Counting from day one of the B.E. · {startLabel}</span>
      </p>
      <div className="since-counter__units" role="timer" aria-label={`${days} days since I started studying computing in ${startLabel}`}>
        <div className="since-counter__unit">
          <Odometer value={days} digits={4} active={isVisible} label={`${days} days`} />
          <span className="mono">days</span>
        </div>
        <div className="since-counter__unit">
          <TickGroup text={twoDigits(hours)} />
          <span className="mono">hrs</span>
        </div>
        <div className="since-counter__unit">
          <TickGroup text={twoDigits(minutes)} />
          <span className="mono">min</span>
        </div>
        <div className="since-counter__unit">
          <TickGroup text={twoDigits(seconds)} />
          <span className="mono">sec</span>
        </div>
      </div>
    </div>
  );
}
