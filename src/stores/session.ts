import { authService } from '@/services/authService'
import { useAccountStatementStore } from '@/stores/accountStatement.store'
import { useContractStore } from '@/stores/contract.store'
import { usePaymentsStore } from '@/stores/payments.store'

// Dispara en paralelo la carga de la información de las vistas internas
export function loadSessionData(force = false) {
  void authService.me().catch(() => {
    console.error('No se pudo obtener el usuario de la sesión.')
  })

  return Promise.allSettled([
    useContractStore().load(force),
    usePaymentsStore().load(force),
    useAccountStatementStore().load(force),
  ]).then((results) => {
    const names = ['contrato', 'pagos', 'estado de cuenta']
    results.forEach((result, index) => {
      if (result.status === 'rejected') console.error(`No se pudo cargar: ${names[index]}.`)
    })
    return results
  })
}

export function resetSessionData() {
  useContractStore().reset()
  usePaymentsStore().reset()
  useAccountStatementStore().reset()
}
