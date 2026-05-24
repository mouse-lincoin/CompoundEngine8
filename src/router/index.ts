import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: { title: '仪表盘' },
  },
  {
    path: '/snowball',
    name: 'Snowball',
    component: () => import('@/views/SnowballView.vue'),
    meta: { title: '复利雪球' },
  },
  {
    path: '/moat',
    name: 'Moat',
    component: () => import('@/views/MoatView.vue'),
    meta: { title: '护城河分析' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to, _from, next) => {
  document.title = to.meta.title
    ? `${to.meta.title} - Compound Engine 8`
    : 'Compound Engine 8'
  next()
})

export default router
