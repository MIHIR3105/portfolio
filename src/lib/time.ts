/** A calendar month as `[year, month]`, with month 1-12. */
export type YearMonth = [year: number, month: number];

/** Months since year 0, so two months can be compared or subtracted. */
export const monthIndex = ([year, month]: YearMonth) => year * 12 + (month - 1);

/** Whole calendar months from `from` to `to` (or to this month when `to` is null), both months included. */
export function monthsInclusive(from: YearMonth, to: YearMonth | null, now = new Date()): number {
  const end = to ? monthIndex(to) : now.getFullYear() * 12 + now.getMonth();
  return Math.max(0, end - monthIndex(from) + 1);
}
