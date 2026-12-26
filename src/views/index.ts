// Login view
export const LoginView = () => import('./auth/LoginView.vue')
export const LoginBiometricView = () => import('./auth/LoginBiometric.vue')
export const LoginPasswordView = () => import('./auth/LoginPasswordView.vue')
export const RegisterView = () => import('./auth/RegisterView.vue')
export const RecoveryPassView = () => import('./auth/RecoveryPass.vue')

// Inside views
export const HomeView = () => import('./inside/HomeView.vue')
export const MyPaymentsView = () => import('./inside/MyPaymentsView.vue')
export const AccountStatusView = () => import('./inside/AccountStatusView.vue')
export const AccountStatementDocumentView = () =>
  import('./inside/AccountStatementDocumentView.vue')
export const SettingsView = () => import('./inside/SettingsView.vue')
export const EventsView = () => import('./inside/EventsView.vue')
