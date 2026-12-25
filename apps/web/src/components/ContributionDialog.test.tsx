import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import type { ContributionRequest } from '../types/board'
import { ContributionDialog } from './ContributionDialog'

function setup(onSave: (request: ContributionRequest) => Promise<void>) {
  const onClose = vi.fn()
  render(
    <ContributionDialog
      goalTitle="Save $5,000"
      year={2027}
      today="2027-07-16"
      initialDate="2027-07-14"
      onSave={onSave}
      onClose={onClose}
    />,
  )
  return { onClose, user: userEvent.setup() }
}

it('explains an invalid amount and does not save', async () => {
  const onSave = vi.fn(async () => {})
  const { user } = setup(onSave)
  await user.type(screen.getByLabelText('Amount ($)'), '0')
  await user.click(screen.getByRole('button', { name: 'Save contribution' }))
  expect(screen.getByText(/Enter an amount/)).toBeInTheDocument()
  expect(onSave).not.toHaveBeenCalled()
})

it('reuses the request ID on retry and changes it when the details change', async () => {
  const onSave = vi.fn<(request: ContributionRequest) => Promise<void>>()
  onSave.mockRejectedValueOnce(new Error('offline')).mockRejectedValueOnce(new Error('offline')).mockResolvedValue()
  const { user, onClose } = setup(onSave)
  const amount = screen.getByLabelText('Amount ($)')
  const save = () => user.click(screen.getByRole('button', { name: 'Save contribution' }))

  await user.type(amount, '200')
  await save()
  expect(await screen.findByRole('alert')).toHaveTextContent(/Try again/)
  expect(amount).toHaveValue('200')
  expect(onClose).not.toHaveBeenCalled()

  await save()
  await screen.findByRole('alert')
  await user.type(amount, '.50')
  await save()

  const ids = onSave.mock.calls.map(([request]) => request.requestId)
  expect(ids[1]).toBe(ids[0])
  expect(ids[2]).not.toBe(ids[0])
  expect(onClose).toHaveBeenCalledOnce()
})
