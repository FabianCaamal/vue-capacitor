import { authService } from '@/services/authService'
import { useAccountStatementStore } from '@/stores/accountStatement.store'
import { useContractStore } from '@/stores/contract.store'
import { usePaymentsStore } from '@/stores/payments.store'

// Dispara en paralelo la carga de la información de las vistas internas
export function loadSessionData(force = false) {
  authService.me()

  return Promise.allSettled([
    useContractStore().load(force),
    usePaymentsStore().load(force),
    useAccountStatementStore().load(force),
  ])
}

export function resetSessionData() {
  useContractStore().reset()
  usePaymentsStore().reset()
  useAccountStatementStore().reset()
}
