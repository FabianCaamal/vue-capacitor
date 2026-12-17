export function formatCurrency(amount: number = 0, withDecimals = true) {
  const value = withDecimals ? amount : Math.trunc(amount)

  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: withDecimals ? 2 : 0,
    maximumFractionDigits: withDecimals ? 2 : 0,
  }).format(value)
}
