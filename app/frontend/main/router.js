import Vue from 'vue'
import VueRouter from 'vue-router'
import MainHelloView from './views/MainHelloView.vue'
import MainAboutView from './views/MainAboutView.vue'

Vue.use(VueRouter)

const routes = [
  { path: '/', name: 'main-home', component: MainHelloView },
  { path: '/about', name: 'main-about', component: MainAboutView },
]

export const mainRouter = new VueRouter({
  mode: 'hash',
  routes,
})
