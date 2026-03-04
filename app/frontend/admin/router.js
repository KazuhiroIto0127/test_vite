import { createRouter, createWebHashHistory } from 'vue-router'
import AdminDashboardView from './views/AdminDashboardView.vue'
import AdminUsersView from './views/AdminUsersView.vue'

const routes = [
  { path: '/', name: 'admin-dashboard', component: AdminDashboardView },
  { path: '/users', name: 'admin-users', component: AdminUsersView },
]

export const adminRouter = createRouter({
  history: createWebHashHistory(),
  routes,
})
