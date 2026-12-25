import { activityDateError } from '../lib/calendar'
import { formatMoney, MAX_AMOUNT_MINOR } from '../lib/money'
import type { Board, ContributionRequest, ContributionResult } from '../types/board'
import { createFixtureBoard } from './fixtureBoard'

export interface BoardClient {
  /** GET /api/boards/{year} */
  getBoard(year: number): Promise<Board>
  /** POST /api/goals/{goalId}/contributions */
  addContribution(goalId: string, request: ContributionRequest): Promise<ContributionResult>
}

/** Keeps the sample board in memory. Reloading the page resets it. */
export function createFixtureClient(): BoardClient {
  const board = createFixtureBoard()
  const accepted = new Map<string, ContributionRequest>()

  return {
    async getBoard(year) {
      if (year !== board.year) throw new Error(`There is no ${year} board.`)
      return structuredClone(board)
    },

    async addContribution(goalId, request) {
      const goal = board.goals.find((candidate) => candidate.id === goalId)
      if (goal?.type !== 'savings') throw new Error('Savings goal not found.')

      const { amountMinor, date, requestId } = request
      if (!Number.isSafeInteger(amountMinor) || amountMinor <= 0 || amountMinor > MAX_AMOUNT_MINOR) {
        throw new Error('Invalid amount.')
      }
      const dateError = activityDateError(date, board.year, board.today)
      if (dateError) throw new Error(dateError)

      const requestKey = `${goalId}:${requestId}`
      const previous = accepted.get(requestKey)
      if (previous && (previous.amountMinor !== amountMinor || previous.date !== date)) {
        throw new Error('This request ID was already used for a different contribution.')
      }
      if (!previous) {
        accepted.set(requestKey, { ...request })
        goal.savedMinor += amountMinor
        const items = (board.activity[date] ??= [])
        items.push({ id: requestId, goalId, label: `Saved ${formatMoney(amountMinor)}` })
      }

      return structuredClone({ goal, date, activity: board.activity[date] })
    },
  }
}

/** The client used by the app. Swap in the API client here when it is ready. */
export const boardClient: BoardClient = createFixtureClient()
