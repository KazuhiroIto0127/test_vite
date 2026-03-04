import Vue from 'vue'
import HomeApp from './components/HomeApp.vue'

export function mountHomeApp(el) {
  new Vue({
    render: (h) => h(HomeApp),
  }).$mount(el)
}
