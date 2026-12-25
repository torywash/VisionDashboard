import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { createFixtureClient } from '../data/boardClient'
import { BoardPage } from './BoardPage'

async function openBoard(client = createFixtureClient()) {
  render(<BoardPage client={client} />)
  await screen.findByRole('heading', { name: 'My 2027 vision' })
  return userEvent.setup()
}

async function logTwoHundred(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole('button', { name: 'Log contribution' }))
  await user.type(screen.getByLabelText('Amount ($)'), '200')
  await user.click(screen.getByRole('button', { name: 'Save contribution' }))
}

it('updates the savings card and July 14 together', async () => {
  const user = await openBoard()
  expect(screen.getByText('$3,800 / $5,000')).toBeInTheDocument()
  expect(screen.getByText('76%')).toBeInTheDocument()
  expect(screen.getByRole('status')).toHaveTextContent('Jul 14 · 1 completed')

  await logTwoHundred(user)

  expect(await screen.findByText('$4,000 / $5,000')).toBeInTheDocument()
  expect(screen.getByText('80%')).toBeInTheDocument()
  expect(screen.getByRole('status')).toHaveTextContent('Jul 14 · 2 completed')
  expect(screen.getByText('Saved $200')).toBeInTheDocument()
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

it('keeps the previous totals when a save fails', async () => {
  const client = createFixtureClient()
  const user = await openBoard({ ...client, addContribution: () => Promise.reject(new Error('offline')) })
  await logTwoHundred(user)
  expect(await screen.findByRole('alert')).toBeInTheDocument()
  expect(screen.getByLabelText('Amount ($)')).toHaveValue('200')
  expect(screen.getByText('$3,800 / $5,000')).toBeInTheDocument()
  expect(screen.getAllByRole('status')[0]).toHaveTextContent('Jul 14 · 1 completed')
})

it('reaches every month and shows empty and upcoming days', async () => {
  const user = await openBoard()
  const previous = screen.getByRole('button', { name: 'Previous month' })
  const next = screen.getByRole('button', { name: 'Next month' })
  for (let i = 0; i < 6; i++) await user.click(previous)
  expect(screen.getByRole('group', { name: /January 2027/ })).toBeInTheDocument()
  expect(previous).toBeDisabled()

  const january = within(screen.getByRole('group', { name: /January 2027/ }))
  await user.click(january.getByRole('button', { name: /January 2, 2027/ }))
  expect(screen.getByRole('status')).toHaveTextContent('No activity logged')

  for (let i = 0; i < 11; i++) await user.click(next)
  expect(screen.getByRole('group', { name: /December 2027/ })).toBeInTheDocument()
  expect(next).toBeDisabled()
  expect(screen.getByRole('status')).toHaveTextContent('Upcoming')
})

it('moves through the year with the arrow keys', async () => {
  const user = await openBoard()
  const year = within(screen.getByRole('group', { name: '2027 activity by day' }))
  await user.click(year.getByRole('button', { name: /July 14, 2027/ }))
  await user.keyboard('{ArrowLeft}{ArrowUp}')
  expect(year.getByRole('button', { name: /July 6, 2027/ })).toHaveFocus()
  expect(screen.getByRole('status')).toHaveTextContent('Jul 6')
})

it('offers a retry when the board does not load', async () => {
  const client = createFixtureClient()
  let calls = 0
  const flaky = {
    ...client,
    getBoard: (year: number) => (calls++ === 0 ? Promise.reject(new Error('offline')) : client.getBoard(year)),
  }
  render(<BoardPage client={flaky} />)
  await userEvent.click(await screen.findByRole('button', { name: 'Try again' }))
  expect(await screen.findByRole('heading', { name: 'My 2027 vision' })).toBeInTheDocument()
})
