
import { createRouter, createWebHistory } from 'vue-router'
import Homepage from '../views/Homepage.vue'
import Notfound from '../views/Notfound.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Homepage
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutPage.vue')
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/Contact.vue')
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('../views/ProejctView.vue')
    },
    {
      path: '/projects/:id',
      name: 'projectDetail',
      component: () => import('../views/ProjectDetailView.vue'),
      props: true
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'notFound',
      component: Notfound
    }
  ]
})

export default router