import { createRouter, createWebHistory } from 'vue-router'
import i18n, { saveLocale } from '../i18n'
import Home from '../views/Home.vue'
import Privacy from '../views/Privacy.vue'
import Terms from '../views/Terms.vue'
import Contact from '../views/Contact.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
    meta: { titleKey: 'meta.homeTitle' }
  },
  {
    path: '/privacy',
    alias: '/privacy/',
    name: 'privacy',
    component: Privacy,
    meta: { titleKey: 'meta.privacyTitle' }
  },
  {
    path: '/terms',
    alias: '/terms/',
    name: 'terms',
    component: Terms,
    meta: { titleKey: 'meta.termsTitle' }
  },
  {
    path: '/contact',
    alias: '/contact/',
    name: 'contact',
    component: Contact,
    meta: { titleKey: 'meta.contactTitle' }
  },
  {
    path: '/ru',
    alias: '/ru/',
    redirect: () => {
      i18n.global.locale.value = saveLocale('ru')
      return '/'
    }
  },
  {
    path: '/ru/contact',
    alias: '/ru/contact/',
    redirect: () => {
      i18n.global.locale.value = saveLocale('ru')
      return '/contact'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }
    return { top: 0 }
  }
})

export default router
