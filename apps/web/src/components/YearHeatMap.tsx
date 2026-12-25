import { daysOfYear, firstOfMonth, formatMonthName, weekColumn, weekdayIndex, WEEKDAYS } from '../lib/calendar'
import { moveSelectedDay } from '../lib/dayNavigation'
import { DayCell, type HeatMapProps } from './DayCell'

const KEY_STEPS = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 }

export function YearHeatMap({ year, today, counts, selectedDate, onSelectDate }: HeatMapProps) {
  const days = daysOfYear(year)
  const monthStarts = Array.from({ length: 12 }, (_, index) => firstOfMonth(year, index + 1))
  const columns = weekColumn(days[days.length - 1]) + 1

  // Grid column 1 holds the weekday names, so weeks start in column 2.
  return (
    <div
      className="year-map"
      role="group"
      aria-label={`${year} activity by day`}
      style={{ gridTemplateColumns: `auto repeat(${columns}, minmax(0, 1fr))` }}
      onKeyDown={(event) => moveSelectedDay(event, KEY_STEPS, selectedDate, onSelectDate)}
    >
      {WEEKDAYS.map((weekday, index) => (
        <span key={weekday} className="map-label" aria-hidden="true" style={{ gridColumn: 1, gridRow: index + 1 }}>
          {weekday}
        </span>
      ))}
      {days.map((date) => (
        <DayCell
          key={date}
          date={date}
          count={counts[date] ?? 0}
          isFuture={date > today}
          isSelected={date === selectedDate}
          onSelect={onSelectDate}
          style={{ gridColumn: weekColumn(date) + 2, gridRow: weekdayIndex(date) + 1 }}
        />
      ))}
      {monthStarts.map((date) => (
        <span
          key={date}
          className="map-label"
          aria-hidden="true"
          style={{ gridColumn: `${weekColumn(date) + 2} / span 4`, gridRow: 8 }}
        >
          {formatMonthName(date)}
        </span>
      ))}
    </div>
  )
}
