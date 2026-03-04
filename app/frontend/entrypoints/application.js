import { mountHomeApp } from '../main/app'

const mountEl = document.getElementById('vue-app')

if (mountEl) {
  mountHomeApp(mountEl)
}
