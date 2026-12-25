import { describe, expect, it } from 'vitest'
import { activityDateError, addDays, daysOfMonth, daysOfYear, startOfWeek, weekColumn, weekdayIndex } from './calendar'

describe('calendar', () => {
  it('lists every date in 2027 once', () => {
    const days = daysOfYear(2027)
    expect(days).toHaveLength(365)
    expect(new Set(days).size).toBe(365)
    expect(days[0]).toBe('2027-01-01')
    expect(days.at(-1)).toBe('2027-12-31')
  })

  it('handles leap years', () => {
    expect(daysOfMonth(2028, 2)).toHaveLength(29)
    expect(daysOfMonth(2027, 2)).toHaveLength(28)
  })

  it('uses real weekdays with Monday first', () => {
    expect(weekdayIndex('2027-01-01')).toBe(4) // Friday
    expect(weekdayIndex('2027-07-14')).toBe(2) // Wednesday
    expect(startOfWeek('2027-07-18')).toBe('2027-07-12')
  })

  it('gives each date its own cell in the year grid', () => {
    const cells = daysOfYear(2027).map((date) => `${weekColumn(date)}:${weekdayIndex(date)}`)
    expect(new Set(cells).size).toBe(365)
    expect(weekColumn('2027-01-03')).toBe(0)
    expect(weekColumn('2027-01-04')).toBe(1)
    expect(weekColumn('2027-12-31')).toBe(52)
  })

  it('crosses daylight saving changes one day at a time', () => {
    expect(addDays('2027-03-13', 1)).toBe('2027-03-14')
    expect(addDays('2027-03-14', 1)).toBe('2027-03-15')
    expect(addDays('2027-11-07', 1)).toBe('2027-11-08')
  })

  it('accepts only real dates in the board year up to today', () => {
    const check = (date: string) => activityDateError(date, 2027, '2027-07-16')
    expect(check('2027-01-01')).toBeNull()
    expect(check('2027-07-16')).toBeNull()
    expect(check('2027-07-17')).toMatch(/today or an earlier/)
    expect(check('2026-12-31')).toMatch(/in 2027/)
    expect(check('2027-02-30')).toMatch(/valid date/)
    expect(check('')).toMatch(/valid date/)
  })
})
