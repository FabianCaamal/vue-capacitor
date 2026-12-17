import { mockData } from '@/helpers/mock'

export const accountStatementService = {
  getAccountStatement() {
    return mockData(null, 'accountStatement.getAccountStatement')
  },
}
