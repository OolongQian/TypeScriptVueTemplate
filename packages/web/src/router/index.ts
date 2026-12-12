import { createRouter, createWebHistory } from 'vue-router'
import Example from '@/view/Example.vue'
import Login from '@/view/Login.vue'
import Logout from '@/view/Logout.vue'
import Notice from '@/view/Notice.vue'
import Axios from '@/view/Axios.vue'
import TypedAxios from '@/view/TypedAxios.vue'
import { http  } from '@/http'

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

router.beforeEach(async (to) => {
  if (to.path == '/login') 
    return true; 
  
  const response = await http.get<boolean>('http://localhost:3000/lc/me'); 
  const logged_in: boolean = response.data; 
  console.log('before each', logged_in); 
  if (!logged_in)
    return { path: '/login' }
  else 
    return true; 
})
