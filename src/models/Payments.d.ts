export interface Payment {
  id: number
  title: string
  date: string
  amount: string
}

export interface PaymentsPlan {
  title: string
  total: number
  paid: number
}

export interface PaymentsResponse {
  plan: PaymentsPlan
  year: number
  payments: Payment[]
}
