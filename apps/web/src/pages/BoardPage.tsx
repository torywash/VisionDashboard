import { useEffect, useState } from 'react'
import { ActivityPanel } from '../components/ActivityPanel'
import { AppHeader } from '../components/AppHeader'
import { BottomNav } from '../components/BottomNav'
import { ContributionDialog } from '../components/ContributionDialog'
import { PhotoCard } from '../components/PhotoCard'
import { SavingsCard } from '../components/SavingsCard'
import { WorkoutCard } from '../components/WorkoutCard'
import type { BoardClient } from '../data/boardClient'
import type { Board, Card, ContributionRequest, DateKey } from '../types/board'

const BOARD_YEAR = 2027

/** Opens on the most recent day with activity, or today when there is none. */
function initialDate(board: Board): DateKey {
  const activeDates = Object.keys(board.activity).filter((date) => date <= board.today)
  return activeDates.sort().at(-1) ?? clampToYear(board.today, board.year)
}

function clampToYear(date: DateKey, year: number): DateKey {
  if (date < `${year}-01-01`) return `${year}-01-01`
  if (date > `${year}-12-31`) return `${year}-12-31`
  return date
}

export function BoardPage({ client }: { client: BoardClient }) {
  const [board, setBoard] = useState<Board | null>(null)
  const [loadFailed, setLoadFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [selectedDate, setSelectedDate] = useState<DateKey>('')
  const [savingsGoalId, setSavingsGoalId] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false
    client.getBoard(BOARD_YEAR).then(
      (loaded) => {
        if (ignore) return
        setBoard(loaded)
        setSelectedDate(initialDate(loaded))
      },
      () => {
        if (!ignore) setLoadFailed(true)
      },
    )
    return () => {
      ignore = true
    }
  }, [client, attempt])

  if (!board) {
    return (
      <main className="board-message">
        {loadFailed ? (
          <>
            <p role="alert">Your board couldn’t be loaded.</p>
            <button
              type="button"
              className="button"
              onClick={() => {
                setLoadFailed(false)
                setAttempt(attempt + 1)
              }}
            >
              Try again
            </button>
          </>
        ) : (
          <p role="status">Loading your board…</p>
        )}
      </main>
    )
  }

  async function saveContribution(goalId: string, request: ContributionRequest) {
    const result = await client.addContribution(goalId, request)
    setBoard((current) =>
      current && {
        ...current,
        goals: current.goals.map((goal) => (goal.id === result.goal.id ? result.goal : goal)),
        activity: { ...current.activity, [result.date]: result.activity },
      },
    )
    setSelectedDate(result.date)
  }

  function renderCard(card: Card) {
    const goal = board?.goals.find((candidate) => candidate.id === card.goalId)
    switch (goal?.type) {
      case 'milestone':
        return <PhotoCard key={card.id} goal={goal} photo={card.photo} />
      case 'savings':
        return <SavingsCard key={card.id} goal={goal} onLogContribution={() => setSavingsGoalId(goal.id)} />
      case 'recurring':
        return <WorkoutCard key={card.id} goal={goal} />
      default:
        return null
    }
  }

  const savingsGoal = board.goals.find((goal) => goal.id === savingsGoalId)

  return (
    <div className="app">
      <AppHeader title={board.title} />
      <main className="board">
        <div className="card-grid">{board.cards.map(renderCard)}</div>
        <ActivityPanel board={board} selectedDate={selectedDate} onSelectDate={setSelectedDate} />
      </main>
      <BottomNav />
      {savingsGoal && (
        <ContributionDialog
          goalTitle={savingsGoal.title}
          year={board.year}
          today={board.today}
          initialDate={selectedDate <= board.today ? selectedDate : board.today}
          onSave={(request) => saveContribution(savingsGoal.id, request)}
          onClose={() => setSavingsGoalId(null)}
        />
      )}
    </div>
  )
}
