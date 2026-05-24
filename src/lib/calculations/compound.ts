/**
 * Compound Engine - Core compounding formula
 * A = P(1 + r/n)^nt
 */

export interface CompoundParams {
  principal: number
  rate: number
  periodsPerYear: number
  years: number
}

export interface CompoundResult {
  finalAmount: number
  totalInterest: number
  growthFactor: number
}

export function compound(params: CompoundParams): CompoundResult {
  const { principal, rate, periodsPerYear, years } = params
  const n = periodsPerYear
  const t = years
  const r = rate

  const growthFactor = Math.pow(1 + r / n, n * t)
  const finalAmount = principal * growthFactor
  const totalInterest = finalAmount - principal

  return {
    finalAmount,
    totalInterest,
    growthFactor,
  }
}
