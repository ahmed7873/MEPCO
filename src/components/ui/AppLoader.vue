<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useAppStore } from '@/stores/app'
import gsap from 'gsap'

const appStore = useAppStore()
const loaderRef = ref<HTMLElement | null>(null)

onMounted(() => {
  if (!loaderRef.value) return
  
  // Animate the drops
  gsap.to('.paint-drop', {
    y: 20,
    duration: 1,
    yoyo: true,
    repeat: -1,
    stagger: 0.2,
    ease: "sine.inOut"
  })
})
</script>

<template>
  <div 
    ref="loaderRef"
    class="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg"
    :class="{ 'opacity-0 pointer-events-none transition-opacity duration-500': !appStore.isLoading }"
  >
    <div class="relative w-24 h-24 mb-6">
      <div class="absolute inset-0 rounded-full border-4 border-border"></div>
      <div class="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
      
      <!-- Paint Drops inside -->
      <div class="absolute inset-0 flex items-center justify-center gap-1 overflow-hidden rounded-full">
        <div class="paint-drop w-3 h-3 rounded-full bg-primary" style="transform: translateY(-10px)"></div>
        <div class="paint-drop w-3 h-3 rounded-full bg-secondary" style="transform: translateY(-20px)"></div>
        <div class="paint-drop w-3 h-3 rounded-full bg-accent" style="transform: translateY(-15px)"></div>
      </div>
    </div>
    <h2 class="text-2xl font-bold font-heading text-text animate-pulse">MEPCO</h2>
    <p class="text-sm text-text-muted mt-2 tracking-widest uppercase">{{ $t('common.loading') }}</p>
  </div>
</template>
