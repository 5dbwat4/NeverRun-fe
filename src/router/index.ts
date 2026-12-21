import { ref } from 'vue'
import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'
import { routes } from 'vue-router/auto-routes'

export const routeLoading = ref(false)

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach(() => {
  routeLoading.value = true
})

router.afterEach(() => {
  routeLoading.value = false
})

router.onError(() => {
  routeLoading.value = false
})