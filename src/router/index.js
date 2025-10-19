import { createRouter, createWebHistory } from 'vue-router'
import LoginAuth from '../views/Auth/LoginAuth.vue'
import Dashboard from '../views/Auth/Dashboard.vue'
import Products from '../views/products.vue' 

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'Login', component: LoginAuth },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard, meta: { requiresAuth: true } },
  { path: '/products', name: 'Products', component: Products, meta: { requiresAuth: true } },
  { path: '/:pathMatch(.*)*', redirect: '/login' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('auth_token');

  if (to.meta.requiresAuth && !token) {
    next('/login');
  } else {
    next(); 
  }
});


export default router;
