import type { Card, MilestoneGoal } from '../types/board'

interface PhotoCardProps {
  goal: MilestoneGoal
  photo: Card['photo']
}

export function PhotoCard({ goal, photo }: PhotoCardProps) {
  return (
    <article className="card photo-card">
      {photo && <img src={photo.url} alt={photo.alt} />}
      <div className="photo-card-footer">
        <h2>{goal.title}</h2>
        {goal.nextStep && (
          <button type="button" className="button" disabled title="Coming soon">
            {goal.nextStep}
          </button>
        )}
      </div>
    </article>
  )
}
