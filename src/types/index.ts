export interface User {
  id: string
  email?: string
  createdAt: string
}

export interface PortfolioSummary {
  totalValue: number
  totalCost: number
  unrealizedPnl: number
  unrealizedPnlPercent: number
}
