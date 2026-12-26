import { routesNames } from './routesNames'
import * as Views from '@/views'

export const routes = [
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: routesNames.home },
  },
  {
    path: '/auth',
    component: () => import('@/components/layouts/AuthLayout.vue'),
    meta: { isAuthSection: true },
    redirect: { name: routesNames.login },
    children: [
      {
        path: 'login',
        name: routesNames.login,
        component: Views.LoginView,
        meta: { title: 'Iniciar sesión' },
      },
      {
        path: 'registro',
        name: routesNames.register,
        component: Views.RegisterView,
        meta: { title: 'Registrarse' },
      },
      {
        path: 'biometricos',
        name: routesNames.loginBiometric,
        component: Views.LoginBiometricView,
        meta: { title: 'Biométrico' },
      },
      {
        path: 'password',
        name: routesNames.loginPassword,
        component: Views.LoginPasswordView,
        meta: { title: 'Ingresar contraseña' },
      },
      {
        path: 'recovery-pass',
        name: routesNames.recoveryPass,
        component: Views.RecoveryPassView,
        meta: { title: 'Recuperar contraseña' },
      },
    ],
  },
  {
    path: '/estado-cuenta/documento',
    name: routesNames.accountStatementDocument,
    component: Views.AccountStatementDocumentView,
    meta: { title: 'Estado de cuenta' },
  },
  {
    path: '/eventos',
    name: routesNames.events,
    component: Views.EventsView,
    meta: { title: 'Eventos' },
  },
  {
    path: '/',
    component: () => import('@/components/layouts/AppLayout.vue'),
    redirect: { name: routesNames.home },
    children: [
      {
        path: 'inicio',
        name: routesNames.home,
        component: Views.HomeView,
        meta: { title: 'Mi aplicación' },
      },
      {
        path: 'mis-pagos',
        name: routesNames.myPayments,
        component: Views.MyPaymentsView,
        meta: { title: 'Mis pagos' },
      },
      {
        path: 'estado-cuenta',
        name: routesNames.accountStatus,
        component: Views.AccountStatusView,
        meta: { title: 'Estado de la cuenta' },
      },
      {
        path: 'ajustes',
        name: routesNames.settings,
        component: Views.SettingsView,
        meta: { title: 'Configuración' },
      },
    ],
  },
]
