import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const isLoading = ref(true)
  const loadingProgress = ref(0)

  function startLoading() {
    isLoading.value = true
    loadingProgress.value = 0
  }

  function finishLoading() {
    loadingProgress.value = 100
    setTimeout(() => {
      isLoading.value = false
    }, 500)
  }

  return { isLoading, loadingProgress, startLoading, finishLoading }
})
