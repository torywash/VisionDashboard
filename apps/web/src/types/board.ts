/** A calendar date in the board's time zone, formatted as YYYY-MM-DD. */
export type DateKey = string

interface GoalBase {
  id: string
  title: string
}

export interface SavingsGoal extends GoalBase {
  type: 'savings'
  currency: 'USD'
  savedMinor: number
  targetMinor: number
}

export interface RecurringGoal extends GoalBase {
  type: 'recurring'
  timesPerWeek: number
  completedThisWeek: number
}

export interface MilestoneGoal extends GoalBase {
  type: 'milestone'
  nextStep: string | null
}

export type Goal = SavingsGoal | RecurringGoal | MilestoneGoal

export interface Card {
  id: string
  goalId: string
  photo?: { url: string; alt: string }
}

export interface ActivityItem {
  id: string
  goalId: string
  label: string
}

export type ActivityByDate = Record<DateKey, ActivityItem[]>

export interface Board {
  year: number
  title: string
  timeZone: string
  /** Today's date in the board's time zone, not the device's. */
  today: DateKey
  /** Cards in saved order. */
  cards: Card[]
  goals: Goal[]
  activity: ActivityByDate
}

export interface ContributionInput {
  amountMinor: number
  date: DateKey
}

export interface ContributionRequest extends ContributionInput {
  /** Reused when the same submission is retried, so it is only counted once. */
  requestId: string
}

export interface ContributionResult {
  goal: SavingsGoal
  date: DateKey
  /** All activity on `date` after the save. */
  activity: ActivityItem[]
}
