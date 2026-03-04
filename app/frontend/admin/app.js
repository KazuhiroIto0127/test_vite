import { createApp, h } from 'vue'
import AdminApp from './components/AdminApp.vue'

export function mountAdminApp(el) {
  createApp({
    render: () => h(AdminApp),
  }).mount(el)
}
