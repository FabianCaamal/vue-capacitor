import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: () => import("@/layouts/TabsLayout.vue"),
      children: [
        {
          path: "",
          name: "home",
          component: () => import("@/views/HomeView.vue"),
          meta: { title: "Mi aplicación" },
        },
        {
          path: "my-payments",
          name: "my-payments",
          component: () => import("@/views/MyPayments.vue"),
          meta: { title: "Mis pagos" },
        },
      ],
    },
  ],
});

export default router;
