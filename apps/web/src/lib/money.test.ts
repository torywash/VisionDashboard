import { describe, expect, it } from 'vitest'
import { formatMoney, parseMoney, percentOf } from './money'

describe('money', () => {
  it('formats cents only when needed', () => {
    expect(formatMoney(380_000)).toBe('$3,800')
    expect(formatMoney(1_050)).toBe('$10.50')
  })

  it.each([
    ['200', 20_000],
    ['19.99', 1_999],
    ['1.1', 110],
    ['$1,250.50', 125_050],
    [' 0.01 ', 1],
    ['1000000', 100_000_000],
  ])('parses %s', (text, expected) => {
    expect(parseMoney(text)).toBe(expected)
  })

  it.each(['', '0', '-5', '1.234', '1e3', 'abc', '1,2', '1000000.01'])('rejects "%s"', (text) => {
    expect(parseMoney(text)).toBeNull()
  })

  it('does not round up to 100% early', () => {
    expect(percentOf(380_000, 500_000)).toBe(76)
    expect(percentOf(499_999, 500_000)).toBe(99)
  })
})
