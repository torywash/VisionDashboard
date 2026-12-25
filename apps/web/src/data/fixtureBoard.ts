import trailPlaceholder from '../assets/trail-placeholder.svg'
import { addDays, startOfWeek } from '../lib/calendar'
import { formatMoney } from '../lib/money'
import type { ActivityByDate, Board, DateKey } from '../types/board'

/** A fixed clock, so the sample year always has both past and future days. */
export const FIXTURE_TODAY: DateKey = '2027-07-16'

export const SAVINGS_GOAL_ID = 'goal-savings'
export const WORKOUT_GOAL_ID = 'goal-strength'
export const HIKE_GOAL_ID = 'goal-hike'

// Twelve transfers of $300 and one of $200 make up the $3,800 balance.
const contributions: [DateKey, number][] = [
  ...['01', '02', '03', '04', '05', '06'].flatMap((month): [DateKey, number][] => [
    [`2027-${month}-01`, 30_000],
    [`2027-${month}-15`, 30_000],
  ]),
  ['2027-07-01', 20_000],
]

function workoutDates(): DateKey[] {
  const dates: DateKey[] = []
  let week = 0
  for (let monday = '2027-01-04'; monday <= FIXTURE_TODAY; monday = addDays(monday, 7)) {
    dates.push(monday, addDays(monday, 2))
    // Most weeks include a third session. The current week is still open.
    if (week % 4 !== 3) dates.push(addDays(monday, week % 2 === 0 ? 4 : 5))
    week += 1
  }
  return dates.filter((date) => date < FIXTURE_TODAY)
}

/** Builds a new copy each time so one client's changes never leak into another. */
export function createFixtureBoard(): Board {
  const activity: ActivityByDate = {}
  const add = (date: DateKey, goalId: string, label: string) => {
    const items = (activity[date] ??= [])
    items.push({ id: `${goalId}-${date}`, goalId, label })
  }

  const workouts = workoutDates()
  contributions.forEach(([date, amount]) => add(date, SAVINGS_GOAL_ID, `Saved ${formatMoney(amount)}`))
  workouts.forEach((date) => add(date, WORKOUT_GOAL_ID, 'Strength workout'))

  const weekStart = startOfWeek(FIXTURE_TODAY)

  return {
    year: 2027,
    title: 'My 2027 vision',
    timeZone: 'America/Chicago',
    today: FIXTURE_TODAY,
    cards: [
      {
        id: 'card-hike',
        goalId: HIKE_GOAL_ID,
        photo: { url: trailPlaceholder, alt: 'Placeholder illustration of a mountain trail' },
      },
      { id: 'card-savings', goalId: SAVINGS_GOAL_ID },
      { id: 'card-strength', goalId: WORKOUT_GOAL_ID },
    ],
    goals: [
      { id: HIKE_GOAL_ID, type: 'milestone', title: 'Hike a national park', nextStep: 'Choose a park' },
      {
        id: SAVINGS_GOAL_ID,
        type: 'savings',
        title: 'Save $5,000',
        currency: 'USD',
        savedMinor: contributions.reduce((total, [, amount]) => total + amount, 0),
        targetMinor: 500_000,
      },
      {
        id: WORKOUT_GOAL_ID,
        type: 'recurring',
        title: 'Strength training',
        timesPerWeek: 3,
        completedThisWeek: workouts.filter((date) => date >= weekStart).length,
      },
    ],
    activity,
  }
}
