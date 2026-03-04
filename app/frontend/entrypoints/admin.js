import { mountAdminApp } from '../admin/app'

const mountEl = document.getElementById('admin-app')

if (mountEl) {
  mountAdminApp(mountEl)
}
