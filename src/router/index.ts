import { createRouter, createWebHistory } from 'vue-router'

import DashboardPage from '@/pages/DashboardPage.vue'
import HomePage from '@/pages/HomePage.vue'
import LoginPage from '@/pages/LoginPage.vue'
import RegisterPage from '@/pages/RegisterPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: LoginPage,
    },

    {
      path: '/register',
      component: RegisterPage,
    },

    {
      path: '/home',
      component: HomePage,
    },

    {
      path: '/dashboard',
      component: DashboardPage,
    },
  ],
})

export default router
