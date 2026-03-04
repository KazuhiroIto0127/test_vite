import Vue from 'vue'
import { BootstrapVue, IconsPlugin } from 'bootstrap-vue'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue/dist/bootstrap-vue.css'
import HomeApp from './components/HomeApp.vue'
import { mainRouter } from './router'

Vue.use(BootstrapVue)
Vue.use(IconsPlugin)

export function mountHomeApp(el) {
  new Vue({
    router: mainRouter,
    render: (h) => h(HomeApp),
  }).$mount(el)
}
