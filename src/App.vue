<script setup lang="ts">
import { onMounted } from 'vue'
import { useThemeStore } from './stores/theme'
import { useLanguageStore } from './stores/language'
import { useAppStore } from './stores/app'
import { useSmoothScroll } from './composables/useSmoothScroll'
import AppLoader from './components/ui/AppLoader.vue'
import AppLayout from './components/layout/AppLayout.vue'

const themeStore = useThemeStore()
const languageStore = useLanguageStore()
const appStore = useAppStore()

// Initialize stores
onMounted(() => {
  themeStore.init()
  languageStore.init()
  
  // Simulate initial load
  setTimeout(() => {
    appStore.finishLoading()
  }, 1500)
})

// Initialize smooth scroll globally
useSmoothScroll()
</script>

<template>
  <AppLoader v-if="appStore.isLoading" />
  
  <AppLayout>
    <router-view v-slot="{ Component }">
      <transition name="page" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </AppLayout>
</template>
