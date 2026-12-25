import type { KeyboardEvent } from 'react'
import type { DateKey } from '../types/board'
import { addDays } from './calendar'

/**
 * Moves the selection with the arrow keys. `steps` maps each key to a number
 * of days. Keys that would leave the grid are ignored.
 */
export function moveSelectedDay(
  event: KeyboardEvent<HTMLElement>,
  steps: Record<string, number>,
  selectedDate: DateKey,
  onSelectDate: (date: DateKey) => void,
) {
  const step = steps[event.key]
  if (step === undefined) return
  event.preventDefault()
  const date = addDays(selectedDate, step)
  const cell = event.currentTarget.querySelector<HTMLElement>(`[data-date="${date}"]`)
  if (!cell) return
  onSelectDate(date)
  cell.focus()
}
