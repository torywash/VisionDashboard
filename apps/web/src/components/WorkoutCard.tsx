import type { RecurringGoal } from '../types/board'

export function WorkoutCard({ goal }: { goal: RecurringGoal }) {
  return (
    <article className="card workout-card">
      <h2>{goal.title}</h2>
      <p className="muted">
        {goal.completedThisWeek} of {goal.timesPerWeek} workouts this week
      </p>
      <div className="workout-row">
        <div className="workout-squares" aria-hidden="true">
          {Array.from({ length: goal.timesPerWeek }, (_, index) => (
            <span key={index} className={index < goal.completedThisWeek ? 'done' : undefined} />
          ))}
        </div>
        <button type="button" className="button" disabled title="Coming soon">
          Log workout
        </button>
      </div>
    </article>
  )
}
