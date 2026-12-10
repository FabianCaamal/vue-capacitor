import { mockData } from '@/helpers/mock'
import type { PaymentsResponse } from '@/models/Payments'

export const paymentsService = {
  getPayments() {
    return mockData<PaymentsResponse>(
      {
        plan: { title: 'Avance de tu plan', total: 48, paid: 12 },
        year: 2026,
        payments: [
          { id: 1, title: 'Mensualidad 12 de 28', date: '15 Oct 2026', amount: '$8,500.00' },
          { id: 2, title: 'Mensualidad 13 de 28', date: '05 Nov 2026', amount: '$599.00' },
          { id: 3, title: 'Mensualidad 14 de 28', date: '10 Nov 2026', amount: '$430.50' },
          { id: 4, title: 'Mensualidad 15 de 28', date: '15 Nov 2026', amount: '$500.00' },
          { id: 5, title: 'Mensualidad 16 de 28', date: '20 Nov 2026', amount: '$600.00' },
          { id: 6, title: 'Mensualidad 17 de 28', date: '25 Nov 2026', amount: '$700.00' },
          { id: 7, title: 'Mensualidad 18 de 28', date: '30 Nov 2026', amount: '$800.00' },
          { id: 8, title: 'Mensualidad 19 de 28', date: '05 Dec 2026', amount: '$900.00' },
          { id: 9, title: 'Mensualidad 20 de 28', date: '10 Dec 2026', amount: '$1,000.00' },
          { id: 10, title: 'Mensualidad 21 de 28', date: '15 Dec 2026', amount: '$1,100.00' },
          { id: 11, title: 'Mensualidad 22 de 28', date: '20 Dec 2026', amount: '$1,200.00' },
          { id: 12, title: 'Mensualidad 23 de 28', date: '25 Dec 2026', amount: '$1,300.00' },
        ],
      },
      'payments.getPayments',
    )
  },
}
