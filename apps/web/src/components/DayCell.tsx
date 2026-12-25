import type { CSSProperties } from 'react'
import { formatLongDate } from '../lib/calendar'
import type { DateKey } from '../types/board'

export interface HeatMapProps {
  year: number
  today: DateKey
  counts: Record<DateKey, number>
  selectedDate: DateKey
  onSelectDate: (date: DateKey) => void
}

interface DayCellProps {
  date: DateKey
  count: number
  isFuture: boolean
  isSelected: boolean
  onSelect: (date: DateKey) => void
  style?: CSSProperties
  showNumber?: boolean
}

export function DayCell({ date, count, isFuture, isSelected, onSelect, style, showNumber }: DayCellProps) {
  const label = `${formatLongDate(date)}, ${isFuture ? 'upcoming' : `${count} completed`}`
  return (
    <button
      type="button"
      className="day-cell"
      style={style}
      data-date={date}
      data-level={isFuture ? 'future' : Math.min(count, 4)}
      aria-label={label}
      aria-pressed={isSelected}
      title={label}
      // Only the selected day is a tab stop. Arrow keys reach the others.
      tabIndex={isSelected ? 0 : -1}
      onClick={() => onSelect(date)}
    >
      {showNumber && Number(date.slice(8))}
    </button>
  )
}
