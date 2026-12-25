import { daysOfMonth, firstOfMonth, formatMonthYear, monthOf, weekdayIndex, WEEKDAYS } from '../lib/calendar'
import { moveSelectedDay } from '../lib/dayNavigation'
import { DayCell, type HeatMapProps } from './DayCell'

const KEY_STEPS = { ArrowUp: -7, ArrowDown: 7, ArrowLeft: -1, ArrowRight: 1 }

/** Shows the month of the selected date. Changing month selects its first day. */
export function MonthHeatMap({ year, today, counts, selectedDate, onSelectDate }: HeatMapProps) {
  const month = monthOf(selectedDate)
  const days = daysOfMonth(year, month)
  const monthName = formatMonthYear(selectedDate)

  return (
    <div className="month-map">
      <div className="month-controls">
        <button
          type="button"
          aria-label="Previous month"
          disabled={month === 1}
          onClick={() => onSelectDate(firstOfMonth(year, month - 1))}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <span aria-live="polite">{monthName}</span>
        <button
          type="button"
          aria-label="Next month"
          disabled={month === 12}
          onClick={() => onSelectDate(firstOfMonth(year, month + 1))}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
      <div
        className="month-grid"
        role="group"
        aria-label={`${monthName} activity by day`}
        onKeyDown={(event) => moveSelectedDay(event, KEY_STEPS, selectedDate, onSelectDate)}
      >
        {WEEKDAYS.map((weekday) => (
          <span key={weekday} className="map-label" aria-hidden="true">
            {weekday}
          </span>
        ))}
        {days.map((date, index) => (
          <DayCell
            key={date}
            date={date}
            count={counts[date] ?? 0}
            isFuture={date > today}
            isSelected={date === selectedDate}
            onSelect={onSelectDate}
            style={index === 0 ? { gridColumnStart: weekdayIndex(date) + 1 } : undefined}
            showNumber
          />
        ))}
      </div>
    </div>
  )
}
