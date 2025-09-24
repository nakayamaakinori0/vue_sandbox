import { createMemoryHistory, createRouter } from 'vue-router'

import HomeView from '@/components/HomeView.vue'
import AboutView from '@/components/AboutView.vue'
import ThreeView1 from '@/components/ThreeView1.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/about', component: AboutView },
  { path: '/three1', component: ThreeView1 },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

export default router
