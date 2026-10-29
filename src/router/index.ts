import { createRouter, createWebHistory } from "vue-router";
import * as Views from "@/views";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/:pathMatch(.*)*",
      redirect: { name: "home" },
    },
    {
      path: "/",
      component: () => import("@/layouts/TabsLayout.vue"),
      children: [
        {
          path: "",
          name: "home",
          component: Views.HomeView,
          meta: { title: "Mi aplicación" },
        },
        {
          path: "my-payments",
          name: "my-payments",
          component: Views.MyPaymentsView,
          meta: { title: "Mis pagos" },
        },
        {
          path: "account-status",
          name: "account-status",
          component: Views.AccountStatusView,
          meta: { title: "Estado de la cuenta" },
        },
        {
          path: "settings",
          name: "settings",
          component: Views.SettingsView,
          meta: { title: "Configuración" },
        },
      ],
    },
  ],
});

export default router;
