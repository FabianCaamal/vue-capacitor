import { mockData } from '@/helpers/mock'

export const paymentsService = {
  getPayments() {
    return mockData({}, 'payments.getPayments')
  },
}
