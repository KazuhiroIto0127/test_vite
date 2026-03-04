import { createApp } from 'vue'
import AdminApp from './components/AdminApp.vue'
import { adminRouter } from './router'

export function mountAdminApp(el) {
  createApp(AdminApp).use(adminRouter).mount(el)
}
