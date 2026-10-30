import { routesNames } from "./routesNames";
import * as Views from "@/views";

export const routes = [
  {
    path: "/:pathMatch(.*)*",
    redirect: { name: routesNames.home },
  },
  {
    path: "/auth",
    component: () => import("@/components/layouts/AuthLayout.vue"),
    meta: { isAuthSection: true },
    children: [
      {
        path: "login",
        name: routesNames.login,
        component: Views.LoginView,
        meta: { title: "Iniciar sesión" },
      },
      {
        path: "register",
        name: routesNames.register,
        component: Views.RegisterView,
        meta: { title: "Registrarse" },
      },
    ],
  },
  {
    path: "/",
    component: () => import("@/components/layouts/AppLayout.vue"),
    children: [
      {
        path: "",
        name: routesNames.home,
        component: Views.HomeView,
        meta: { title: "Mi aplicación" },
      },
      {
        path: "my-payments",
        name: routesNames.myPayments,
        component: Views.MyPaymentsView,
        meta: { title: "Mis pagos" },
      },
      {
        path: "account-status",
        name: routesNames.accountStatus,
        component: Views.AccountStatusView,
        meta: { title: "Estado de la cuenta" },
      },
      {
        path: "settings",
        name: routesNames.settings,
        component: Views.SettingsView,
        meta: { title: "Configuración" },
      },
    ],
  },
];
