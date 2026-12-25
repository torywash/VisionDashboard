import { formatShortDate } from '../lib/calendar'
import type { ActivityItem, DateKey } from '../types/board'

interface DayDetailsProps {
  date: DateKey
  items: ActivityItem[]
  isFuture: boolean
}

export function DayDetails({ date, items, isFuture }: DayDetailsProps) {
  return (
    <div className="day-details" role="status">
      <strong>
        {formatShortDate(date)} · {isFuture ? 'Upcoming' : `${items.length} completed`}
      </strong>
      {items.length > 0 ? (
        <ul>
          {items.map((item) => (
            <li key={item.id}>{item.label}</li>
          ))}
        </ul>
      ) : (
        <span className="muted">{isFuture ? 'This day is still ahead' : 'No activity logged'}</span>
      )}
    </div>
  )
}
