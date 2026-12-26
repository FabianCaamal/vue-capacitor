import { CreditCard, CalendarDays, FileText, User } from 'lucide-vue-next'
import { routesNames } from '@/router/routesNames'

export const navbarActions = [
  { label: 'Mis pagos', icon: CreditCard, routeName: routesNames.myPayments },
  { label: 'Calendario', icon: CalendarDays, routeName: routesNames.events },
  {
    label: 'Estado de cuenta',
    icon: FileText,
    routeName: routesNames.accountStatus,
  },
  { label: 'Mis datos', icon: User, routeName: null },
]
