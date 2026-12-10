import { mockData } from '@/helpers/mock'
import type { ContractResponse } from '@/models/Contract'
import carImage from '@/assets/images/car.png'

export const contractService = {
  getContract() {
    return mockData<ContractResponse>(
      {
        customerName: 'Carlos',
        contract: {
          number: 'JF-2324-09123',
          status: 'Activo',
          balance: '$185,320 MXN',
          nextPayment: '15 Nov 2026',
          paymentAmount: '$5,200 MXN',
          image: carImage,
        },
      },
      'contract.getContract',
    )
  },
}
