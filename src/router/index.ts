import { createRouter, createWebHistory } from "vue-router";
import * as Views from "@/views";
import { routesNames } from "./routesNames";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/:pathMatch(.*)*",
      redirect: { name: routesNames.home },
    },
    {
      path: "/login",
      name: routesNames.login,
      component: Views.LoginView,
      meta: { title: "Iniciar sesión" },
    },
    {
      path: "/",
      component: () => import("@/layouts/AppLayout.vue"),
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
  ],
});

export default router;
