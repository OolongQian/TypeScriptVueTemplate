import { createRouter, createWebHistory } from 'vue-router'
import Example from '@/view/Example.vue'
import Login from '@/view/Login.vue'
import Logout from '@/view/Logout.vue'
import Notice from '@/view/Notice.vue'
import Axios from '@/view/Axios.vue'
import TypedAxios from '@/view/TypedAxios.vue'

export const router = createRouter({
  history: createWebHistory('/'),
  routes: [
    { path: '/example', component: Example},
    { path: '/login', component: Login}, 
    { path: '/logout', component: Logout}, 
    { path: '/notice', component: Notice}, 
    { path: '/axios', component: Axios},
    { path: '/typed-axios', component: TypedAxios}, 
  ],
})