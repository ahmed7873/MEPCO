<script setup lang="ts">
import { useLanguageStore } from '@/stores/language'
import { Languages } from 'lucide-vue-next'

const languageStore = useLanguageStore()
</script>

<template>
  <button 
    class="language-switcher group relative flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-300 hover:bg-black/5 dark:hover:bg-white/10 font-medium text-sm focus-visible"
    @click="languageStore.toggle()"
    aria-label="Change Language"
  >
    <Languages class="w-4 h-4 text-primary" />
    <span class="uppercase tracking-wider">{{ languageStore.locale === 'en' ? 'AR' : 'EN' }}</span>
  </button>
</template>
