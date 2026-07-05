<script setup lang="ts">
import { useThemeStore } from '@/stores/theme'
import { Sun, Moon } from 'lucide-vue-next'

const themeStore = useThemeStore()
</script>

<template>
  <button 
    class="theme-switcher group relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 hover:bg-black/5 dark:hover:bg-white/10 overflow-hidden focus-visible"
    @click="themeStore.toggle()"
    :aria-label="themeStore.isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
  >
    <div class="relative w-5 h-5">
      <Sun 
        class="absolute inset-0 text-yellow-500 transition-all duration-500 transform origin-center"
        :class="themeStore.isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'" 
      />
      <Moon 
        class="absolute inset-0 text-blue-400 transition-all duration-500 transform origin-center"
        :class="themeStore.isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'" 
      />
    </div>
  </button>
</template>
