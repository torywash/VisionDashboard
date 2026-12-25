export function ProgressRing({ percent }: { percent: number }) {
  return (
    <div className="ring">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle className="ring-track" cx="50" cy="50" r="44" />
        <circle
          className="ring-value"
          cx="50"
          cy="50"
          r="44"
          pathLength={100}
          strokeDasharray={`${Math.min(percent, 100)} 100`}
        />
      </svg>
      <span>{percent}%</span>
    </div>
  )
}
