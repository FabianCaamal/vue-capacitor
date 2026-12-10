import { mockData } from '@/helpers/mock'
import type { AccountStatementResponse } from '@/models/AccountStatement'

export const accountStatementService = {
  getAccountStatement() {
    return mockData<AccountStatementResponse>(
      {
        summary: {
          currentBalance: '$185,320',
          currency: 'MXN',
          progress: 0.63,
          paidTotal: '$314,680',
          planTotal: '$500,000',
        },
        movements: [
          {
            id: 1,
            type: 'payment',
            title: 'Pago mensualidad',
            date: '15 Oct 2026',
            amount: '- $5,200.00',
            balance: 'Saldo $185,320.00',
          },
          {
            id: 2,
            type: 'payment',
            title: 'Pago mensualidad',
            date: '15 Sep 2026',
            amount: '- $5,200.00',
            balance: 'Saldo $190,520.00',
          },
          {
            id: 3,
            type: 'payment',
            title: 'Pago mensualidad',
            date: '15 Ago 2026',
            amount: '- $5,200.00',
            balance: 'Saldo $195,720.00',
          },
        ],
      },
      'accountStatement.getAccountStatement',
    )
  },
}
