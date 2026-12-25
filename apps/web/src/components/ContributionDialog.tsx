import { type SubmitEvent, useEffect, useRef, useState } from 'react'
import { activityDateError } from '../lib/calendar'
import { parseMoney } from '../lib/money'
import { createRequestId } from '../lib/requestId'
import type { ContributionRequest, DateKey } from '../types/board'

interface ContributionDialogProps {
  goalTitle: string
  year: number
  today: DateKey
  initialDate: DateKey
  onSave: (request: ContributionRequest) => Promise<void>
  onClose: () => void
}

export function ContributionDialog({
  goalTitle,
  year,
  today,
  initialDate,
  onSave,
  onClose,
}: ContributionDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const lastRequest = useRef<ContributionRequest | null>(null)
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState<string>(initialDate)
  const [showErrors, setShowErrors] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveFailed, setSaveFailed] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const amountMinor = parseMoney(amount)
  const amountError = amountMinor === null ? 'Enter an amount from $0.01 to $1,000,000.' : null
  const dateError = activityDateError(date, year, today)

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (saving) return
    setShowErrors(true)
    if (amountMinor === null || dateError) return

    // Retrying the same values reuses the request ID, so a save that went
    // through without a response is not counted twice.
    const previous = lastRequest.current
    const isRetry = previous?.amountMinor === amountMinor && previous.date === date
    const request = isRetry ? previous : { amountMinor, date, requestId: createRequestId() }
    lastRequest.current = request

    setSaving(true)
    setSaveFailed(false)
    try {
      await onSave(request)
      dialogRef.current?.close()
    } catch {
      setSaveFailed(true)
    } finally {
      setSaving(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="contribution-dialog"
      aria-labelledby="contribution-heading"
      onCancel={(event) => {
        if (saving) event.preventDefault()
      }}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <h2 id="contribution-heading">Log contribution</h2>
          <p className="muted">{goalTitle}</p>
        </div>

        <label>
          Amount ($)
          <input
            name="amount"
            inputMode="decimal"
            autoComplete="off"
            autoFocus
            placeholder="200"
            value={amount}
            disabled={saving}
            aria-invalid={showErrors && amountError !== null}
            aria-describedby="amount-error"
            onChange={(event) => setAmount(event.target.value)}
          />
        </label>
        <p id="amount-error" className="field-error">
          {showErrors && amountError}
        </p>

        <label>
          Date
          <input
            name="date"
            type="date"
            min={`${year}-01-01`}
            max={today}
            value={date}
            disabled={saving}
            aria-invalid={showErrors && dateError !== null}
            aria-describedby="date-error"
            onChange={(event) => setDate(event.target.value)}
          />
        </label>
        <p id="date-error" className="field-error">
          {showErrors && dateError}
        </p>

        {saveFailed && (
          <p className="save-error" role="alert">
            We couldn’t confirm the save. Try again with the same details and it will only count once.
          </p>
        )}

        <div className="dialog-actions">
          <button type="button" className="button secondary" disabled={saving} onClick={() => dialogRef.current?.close()}>
            Cancel
          </button>
          <button type="submit" className="button" disabled={saving}>
            {saving ? 'Saving…' : 'Save contribution'}
          </button>
        </div>
      </form>
    </dialog>
  )
}
