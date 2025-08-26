import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Register from '@/views/Register.vue'
import Login from '@/views/Login.vue'
import Profile from '@/views/Profile.vue'
import { useAuthStore } from '@/stores/auth'
import requireAuth from '@/helpers/requireAuth'

const router = createRouter({
  // history: createWebHistory(import.meta.env.BASE_URL),
  history: createWebHistory('/'),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/register',
      name: 'register',
      component: Register
    },
    {
      path: '/login',
      name: 'login',
      component: Login
    },
    {
      path: '/profile',
      name: 'profile',
      component: Profile,
      meta: {
        requiresAuth: true,
        middleware: [requireAuth],
      }
    },
    // otherwise redirect to home
    { path: '/:pathMatch(.*)*', redirect: '/' }
    // {
    //   path: '/:pathMatch(.*)*',
    //   name: PAGES.PAGENOTFOUND,
    //   component: () => import(/* webpackChunkName: "pageNotFound" */ '@/components/pages/PageNotFound/PageNotFound.vue')
    // }
  ],
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)

  
  if (!requiresAuth) {
    // non-protected route, allow access to route
    return next();
  }
    
  const middleware = to.meta.middleware as any;

  const context = {
    to,
    from,
    next,
    authStore,
  };

  return middleware[0]({
    ...context,
    next: middlewarePipeline(context, middleware, 1),
  });
});

function middlewarePipeline(context: any, middleware: any, index: any) {
  const nextMiddleware = middleware[index];

  if (!nextMiddleware) {
    return context.next;
  }

  return () => {
    const nextPipeline = middlewarePipeline(context, middleware, index + 1);

    nextMiddleware({ ...context, next: nextPipeline });
  };
}

export default router;