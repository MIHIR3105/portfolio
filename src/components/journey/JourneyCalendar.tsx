import { useMemo, useRef, type CSSProperties } from 'react';
import { calendarNotes, degrees, firstDayOfStudy, workPeriods } from '../../data/education';
import { useInView } from '../../hooks/useInView';
import { cx } from '../../lib/cx';
import { monthIndex } from '../../lib/time';

const MONTH_INITIALS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

/** What a single month of the calendar was spent on. */
type MonthState = 'study' | 'work' | 'both' | 'idle';

interface CalendarYear {
  year: number;
  months: { monthNumber: number; state: MonthState; isCurrent: boolean }[];
}

/** Builds one row per year, from the first day of study up to the current year. */
function buildCalendar(today: Date): CalendarYear[] {
  const currentIndex = today.getFullYear() * 12 + today.getMonth();
  const covers = (index: number, from: [number, number], to: [number, number] | null) =>
    index >= monthIndex(from) && index <= (to ? monthIndex(to) : currentIndex);

  const yearCount = today.getFullYear() - firstDayOfStudy[0] + 1;
  return Array.from({ length: yearCount }, (_, offset) => {
    const year = firstDayOfStudy[0] + offset;
    const months = Array.from({ length: 12 }, (_, monthOffset) => {
      const index = year * 12 + monthOffset;
      const studying = degrees.some((degree) => covers(index, degree.from, degree.to));
      const working = workPeriods.some((period) => covers(index, period.from, period.to));
      const state: MonthState = studying && working ? 'both' : studying ? 'study' : working ? 'work' : 'idle';
      return { monthNumber: monthOffset + 1, state, isCurrent: index === currentIndex };
    });
    return { year, months };
  });
}

/**
 * The short version of the journey: every month from the first day of the B.E. to today, filled in
 * for study, work, or both. The detailed milestones sit below it.
 *
 * Everything is derived from src/data/education.ts and today's date, so the "this month" marker
 * moves on its own and a new row appears each January.
 */
export function JourneyCalendar() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useInView(ref, { threshold: 0.2 });
  const years = useMemo(() => buildCalendar(new Date()), []);

  const summary =
    `Calendar from ${firstDayOfStudy[0]} to today. Study: ${degrees.map((degree) => `${degree.title}, ${degree.dates}`).join('; ')}. ` +
    `Work: ${workPeriods.map((period) => period.org).join(' and ')}.`;

  return (
    <div className={cx('journey-calendar', isVisible && 'is-visible')} ref={ref}>
      <div className="journey-calendar__grid" role="img" aria-label={summary}>
        <div className="journey-calendar__row journey-calendar__row--head" aria-hidden="true">
          <span className="journey-calendar__year" />
          <div className="journey-calendar__months">
            {MONTH_INITIALS.map((initial, i) => (
              <span key={i}>{initial}</span>
            ))}
          </div>
        </div>

        {years.map((row, rowIndex) => (
          <div className="journey-calendar__row" key={row.year} aria-hidden="true">
            <span className="journey-calendar__year mono">{row.year}</span>
            <div className="journey-calendar__months">
              {row.months.map((month) => (
                <i
                  key={month.monthNumber}
                  className="calendar-cell"
                  data-state={month.state}
                  data-current={month.isCurrent ? '' : undefined}
                  style={{ '--order': rowIndex * 12 + month.monthNumber } as CSSProperties}
                />
              ))}
            </div>
            {calendarNotes[row.year]?.map((note) => (
              <span className="journey-calendar__note" key={note}>
                {note}
              </span>
            ))}
          </div>
        ))}
      </div>

      <ul className="journey-calendar__legend mono" aria-hidden="true">
        <li><i className="calendar-cell" data-state="study" /> Studying</li>
        <li><i className="calendar-cell" data-state="work" /> Working</li>
        <li><i className="calendar-cell" data-state="both" /> Both</li>
        <li><i className="calendar-cell" data-state="idle" data-current="" /> This month</li>
      </ul>
    </div>
  );
}
