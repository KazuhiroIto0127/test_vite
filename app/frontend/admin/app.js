import { createApp, h } from 'vue'
import AdminApp from './components/AdminApp'

export function mountAdminApp(el) {
  createApp({
    render: () => h(AdminApp),
  }).mount(el)
}
