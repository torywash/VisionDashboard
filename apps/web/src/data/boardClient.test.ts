import { describe, expect, it } from 'vitest'
import { createFixtureClient } from './boardClient'
import { SAVINGS_GOAL_ID, WORKOUT_GOAL_ID } from './fixtureBoard'

const request = { amountMinor: 20_000, date: '2027-07-14', requestId: 'request-1' }

async function savingsState(client: ReturnType<typeof createFixtureClient>) {
  const board = await client.getBoard(2027)
  const goal = board.goals.find((candidate) => candidate.id === SAVINGS_GOAL_ID)
  return { saved: goal?.type === 'savings' && goal.savedMinor, count: board.activity['2027-07-14'].length }
}

describe('fixture client', () => {
  it('starts at $3,800 with one workout on July 14 and two this week', async () => {
    const client = createFixtureClient()
    expect(await savingsState(client)).toEqual({ saved: 380_000, count: 1 })
    const board = await client.getBoard(2027)
    expect(board.goals.find((goal) => goal.id === WORKOUT_GOAL_ID)).toMatchObject({ completedThisWeek: 2 })
  })

  it('counts a repeated request once', async () => {
    const client = createFixtureClient()
    const first = await client.addContribution(SAVINGS_GOAL_ID, request)
    expect(await client.addContribution(SAVINGS_GOAL_ID, request)).toEqual(first)
    expect(await savingsState(client)).toEqual({ saved: 400_000, count: 2 })
  })

  it('rejects bad requests without changing the board', async () => {
    const client = createFixtureClient()
    await client.addContribution(SAVINGS_GOAL_ID, request)
    const rejected = [
      client.addContribution(SAVINGS_GOAL_ID, { ...request, amountMinor: 500 }),
      client.addContribution(SAVINGS_GOAL_ID, { ...request, requestId: 'b', amountMinor: 0 }),
      client.addContribution(SAVINGS_GOAL_ID, { ...request, requestId: 'c', date: '2027-07-17' }),
      client.addContribution(WORKOUT_GOAL_ID, { ...request, requestId: 'd' }),
    ]
    const results = await Promise.allSettled(rejected)
    expect(results.every((result) => result.status === 'rejected')).toBe(true)
    expect(await savingsState(client)).toEqual({ saved: 400_000, count: 2 })
  })
})
