import { formatMoney, percentOf } from '../lib/money'
import type { SavingsGoal } from '../types/board'
import { ProgressRing } from './ProgressRing'

interface SavingsCardProps {
  goal: SavingsGoal
  onLogContribution: () => void
}

export function SavingsCard({ goal, onLogContribution }: SavingsCardProps) {
  return (
    <article className="card savings-card">
      <div>
        <h2>{goal.title}</h2>
        <p className="muted">
          {formatMoney(goal.savedMinor)} / {formatMoney(goal.targetMinor)}
        </p>
        <button type="button" className="button" onClick={onLogContribution}>
          Log contribution
        </button>
      </div>
      <ProgressRing percent={percentOf(goal.savedMinor, goal.targetMinor)} />
    </article>
  )
}
