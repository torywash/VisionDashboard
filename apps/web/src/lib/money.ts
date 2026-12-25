export const MAX_AMOUNT_MINOR = 100_000_000

/** Formats cents as dollars, leaving off the cents when they are zero. */
export function formatMoney(amountMinor: number): string {
  const digits = amountMinor % 100 === 0 ? 0 : 2
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amountMinor / 100)
}

/** Converts typed dollars to cents without floating-point math. Returns null if invalid. */
export function parseMoney(text: string): number | null {
  const match = /^\$?(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d{1,2}))?$/.exec(text.trim())
  if (!match) return null
  const dollars = Number(match[1].replaceAll(',', ''))
  const amountMinor = dollars * 100 + Number((match[2] ?? '').padEnd(2, '0'))
  return amountMinor > 0 && amountMinor <= MAX_AMOUNT_MINOR ? amountMinor : null
}

/** Rounds down so a goal never reads 100% before it is reached. */
export function percentOf(savedMinor: number, targetMinor: number): number {
  return targetMinor > 0 ? Math.floor((savedMinor * 100) / targetMinor) : 0
}
