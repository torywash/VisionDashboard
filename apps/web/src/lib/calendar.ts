import type { DateKey } from '../types/board'

// Date keys are parsed and formatted as UTC so the device's time zone and
// daylight saving changes never shift a calendar day.
const DAY_MS = 86_400_000

export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const toDate = (key: DateKey) => new Date(`${key}T00:00:00Z`)
const toKey = (date: Date): DateKey => date.toISOString().slice(0, 10)

export function addDays(key: DateKey, days: number): DateKey {
  return toKey(new Date(toDate(key).getTime() + days * DAY_MS))
}

/** Monday is 0 and Sunday is 6. */
export function weekdayIndex(key: DateKey): number {
  return (toDate(key).getUTCDay() + 6) % 7
}

export function startOfWeek(key: DateKey): DateKey {
  return addDays(key, -weekdayIndex(key))
}

/** Months are numbered from 1 to 12. */
export function firstOfMonth(year: number, month: number): DateKey {
  return `${year}-${String(month).padStart(2, '0')}-01`
}

export function monthOf(key: DateKey): number {
  return Number(key.slice(5, 7))
}

export function daysOfMonth(year: number, month: number): DateKey[] {
  const first = firstOfMonth(year, month)
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate()
  return Array.from({ length: count }, (_, index) => addDays(first, index))
}

export function daysOfYear(year: number): DateKey[] {
  return Array.from({ length: 12 }, (_, index) => daysOfMonth(year, index + 1)).flat()
}

/** Zero-based column of a date in a year grid whose rows are weekdays. */
export function weekColumn(key: DateKey): number {
  const first = `${key.slice(0, 4)}-01-01`
  const dayOfYear = (toDate(key).getTime() - toDate(first).getTime()) / DAY_MS
  return Math.floor((dayOfYear + weekdayIndex(first)) / 7)
}

function format(key: DateKey, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' }).format(toDate(key))
}

export const formatShortDate = (key: DateKey) => format(key, { month: 'short', day: 'numeric' })
export const formatLongDate = (key: DateKey) =>
  format(key, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
export const formatMonthName = (key: DateKey) => format(key, { month: 'short' })
export const formatMonthYear = (key: DateKey) => format(key, { month: 'long', year: 'numeric' })

export function isDateKey(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = toDate(value)
  return !Number.isNaN(date.getTime()) && toKey(date) === value
}

/** Returns a message when activity cannot be logged on the date, otherwise null. */
export function activityDateError(value: string, year: number, today: DateKey): string | null {
  if (!isDateKey(value)) return 'Enter a valid date.'
  if (!value.startsWith(`${year}-`)) return `Choose a date in ${year}.`
  if (value > today) return 'Choose today or an earlier date.'
  return null
}
