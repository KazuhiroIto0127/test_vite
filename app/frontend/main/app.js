import Vue from 'vue'
import HomeApp from './components/HomeApp.vue'
import { mainRouter } from './router'

export function mountHomeApp(el) {
  new Vue({
    router: mainRouter,
    render: (h) => h(HomeApp),
  }).$mount(el)
}
