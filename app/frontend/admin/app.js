import { createApp } from 'vue'
import AdminApp from './components/AdminApp.vue'
import { adminRouter } from './router'
import { adminVuetify } from './vuetify'

export function mountAdminApp(el) {
  createApp(AdminApp).use(adminRouter).use(adminVuetify).mount(el)
}
