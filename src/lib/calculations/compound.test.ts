import { describe, it, expect } from 'vitest'
import { compound } from './compound'

describe('compound', () => {
  it('calculates final amount correctly', () => {
    const result = compound({
      principal: 100000,
      rate: 0.08,
      periodsPerYear: 12,
      years: 10,
    })
    expect(result.finalAmount).toBeCloseTo(221964.02, 1)
    expect(result.totalInterest).toBeCloseTo(121964.02, 1)
  })

  it('returns principal when rate is 0', () => {
    const result = compound({
      principal: 50000,
      rate: 0,
      periodsPerYear: 12,
      years: 5,
    })
    expect(result.finalAmount).toBe(50000)
    expect(result.totalInterest).toBe(0)
  })
})
