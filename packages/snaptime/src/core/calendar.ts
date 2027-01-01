// ─────────────────────────────────────────────────────────────────────────────
// Calendar arithmetic  pure functions over JS Date.
// Used by DateTime to compute dayOfYear, ISO week, quarter, etc. without
// circular imports back into the class.
// ─────────────────────────────────────────────────────────────────────────────

// Cumulative days before each month in a common year, indexed by JS month.
const DAYS_BEFORE_MONTH = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]

/**
 * 1-indexed day of year (Jan 1 = 1).
 */
export function dayOfYear(d: Date, isUtc: boolean): number {
  // Calendar fields preserve years 0-99 and are independent of local offset changes.
  const year = isUtc ? d.getUTCFullYear() : d.getFullYear()
  const month = isUtc ? d.getUTCMonth() : d.getMonth()
  const day = isUtc ? d.getUTCDate() : d.getDate()
  const leapDay = month > 1 && isLeapYear(year) ? 1 : 0
  return (DAYS_BEFORE_MONTH[month] ?? NaN) + leapDay + day
}

/**
 * The Thursday of a date's ISO week, as a UTC midnight. An ISO week belongs to
 * the year its Thursday falls in. Working on the calendar date in UTC keeps
 * local offset changes (DST, skipped days) out of the arithmetic, and
 * setUTCFullYear keeps years 0-99 in their own century.
 */
function isoThursday(d: Date, isUtc: boolean): Date {
  const t = new Date(0)
  if (isUtc) t.setUTCFullYear(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())
  else t.setUTCFullYear(d.getFullYear(), d.getMonth(), d.getDate())
  // Mon=1..Sun=7, with Sun mapped to 7
  t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7))
  return t
}

/**
 * ISO 8601 week number (1-53). Week 1 contains the first Thursday of the year.
 */
export function isoWeek(d: Date, isUtc: boolean): number {
  return Math.ceil(dayOfYear(isoThursday(d, isUtc), true) / 7)
}

/**
 * The "ISO week year"  sometimes differs from the calendar year for dates near
 * the year boundary (e.g. Jan 1 may belong to ISO week 52 of the prior year).
 */
export function isoWeekYear(d: Date, isUtc: boolean): number {
  return isoThursday(d, isUtc).getUTCFullYear()
}

/** Total ISO weeks in a year  52 or 53. */
export function weeksInIsoYear(year: number): number {
  // Dec 28 is always in the last ISO week of its year.
  const d = new Date(0)
  d.setUTCFullYear(year, 11, 28)
  return isoWeek(d, true)
}

/** 1-4. */
export function quarterOf(month1to12: number): number {
  return Math.ceil(month1to12 / 3)
}

/** Weekday index (0=Sunday..6=Saturday). */
export function weekday(d: Date, isUtc: boolean): number {
  return isUtc ? d.getUTCDay() : d.getDay()
}

/** Locale-aware weekday: 0..6 starting from `weekStart`. */
export function localeWeekday(
  d: Date,
  isUtc: boolean,
  weekStart: 'sunday' | 'monday' | 'saturday'
): number {
  const dow = weekday(d, isUtc)
  const offset = weekStart === 'sunday' ? 0 : weekStart === 'monday' ? 1 : 6
  return (dow - offset + 7) % 7
}

/** True if a year is a leap year. */
export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

/** Days in a year  365 or 366. */
export function daysInYear(year: number): number {
  return isLeapYear(year) ? 366 : 365
}
