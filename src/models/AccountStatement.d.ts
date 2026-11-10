export interface AccountSummary {
  currentBalance: string
  currency: string
  progress: number
  paidTotal: string
  planTotal: string
}

export interface Movement {
  id: number
  type: 'payment'
  title: string
  date: string
  amount: string
  balance: string
}

export interface AccountStatementResponse {
  summary: AccountSummary
  movements: Movement[]
}
