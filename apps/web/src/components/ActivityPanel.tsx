import type { Board, DateKey } from '../types/board'
import { DayDetails } from './DayDetails'
import { MonthHeatMap } from './MonthHeatMap'
import { YearHeatMap } from './YearHeatMap'

interface ActivityPanelProps {
  board: Board
  selectedDate: DateKey
  onSelectDate: (date: DateKey) => void
}

export function ActivityPanel({ board, selectedDate, onSelectDate }: ActivityPanelProps) {
  const { year, today, activity } = board
  const counts = Object.fromEntries(Object.entries(activity).map(([date, items]) => [date, items.length]))
  const mapProps = { year, today, counts, selectedDate, onSelectDate }

  // Both maps are rendered. CSS shows the year on desktop and the month on phones.
  return (
    <section className="card activity-panel" aria-labelledby="activity-heading">
      <h2 id="activity-heading">{year} activity</h2>
      <YearHeatMap {...mapProps} />
      <MonthHeatMap {...mapProps} />
      <div className="legend" aria-label="Shading runs from 0 to 4 or more completions" role="img">
        <span>0</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <i key={level} data-level={level} />
        ))}
        <span>4+</span>
        <i data-level="future" />
        <span>Upcoming</span>
      </div>
      <DayDetails date={selectedDate} items={activity[selectedDate] ?? []} isFuture={selectedDate > today} />
    </section>
  )
}
