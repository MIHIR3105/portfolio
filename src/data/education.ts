import { monthIndex, type YearMonth } from '../lib/time';
import type { EducationEntry } from '../types';

export const education: EducationEntry[] = [
  {
    kind: 'degree',
    title: 'Master of Engineering, Software Engineering',
    org: 'Concordia University',
    place: 'Canada',
    dates: 'Jan 2024 – Apr 2026',
    from: [2024, 1],
    to: [2026, 4],
  },
  {
    kind: 'degree',
    title: 'B.E. in Computer Engineering',
    org: 'Vishwakarma Government Engineering College',
    place: 'India',
    dates: 'Aug 2019 – May 2022',
    from: [2019, 8],
    to: [2022, 5],
  },
  { kind: 'certification', title: 'Python for Data Science and Machine Learning Bootcamp', org: 'Certification' },
  { kind: 'certification', title: 'Python Data Structures', org: 'Certification' },
  { kind: 'certification', title: 'Complete Python Bootcamp', org: 'Certification' },
  {
    kind: 'publication',
    title: 'Blockchain-Based Software-Defined Vehicular Networks for Intelligent Transportation System Beyond 5G',
    org: 'Springer book chapter',
    href: 'https://link.springer.com/chapter/10.1007/978-3-030-87049-2_17',
  },
];

/** The two degrees, with the [year, month] ranges the calendar needs. */
export const degrees = education.filter(
  (entry): entry is EducationEntry & { from: YearMonth; to: YearMonth } => entry.kind === 'degree' && !!entry.from && !!entry.to,
);

/** The month the first degree began: where the calendar and the "since day one" counter start. */
export const firstDayOfStudy: YearMonth = degrees.reduce<YearMonth>(
  (earliest, degree) => (monthIndex(degree.from) < monthIndex(earliest) ? degree.from : earliest),
  degrees[0].from,
);

/**
 * Work periods. They feed the calendar, and the live "building software professionally" counter in About.
 * Dates mirror src/data/journey.ts. `to: null` means "present".
 */
export const workPeriods: { id: string; org: string; from: YearMonth; to: YearMonth | null }[] = [
  { id: 'space-infolab', org: 'Space Infolab', from: [2021, 1], to: [2023, 11] },
  { id: 'allstate', org: 'AllState', from: [2026, 1], to: null },
];

/** Short notes shown beside the calendar rows, keyed by year. Only real, dated moments. */
export const calendarNotes: Record<number, string[]> = {
  2019: ['Aug · B.E. begins'],
  2021: ['Jan · Space Infolab begins'],
  2022: ['May · B.E. completed'],
  2023: ['Nov · Space Infolab ends'],
  2024: ['Jan · MEng begins at Concordia'],
  2026: ['Jan · AllState begins', 'Apr · MEng completed'],
};
