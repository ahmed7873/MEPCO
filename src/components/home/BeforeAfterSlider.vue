<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const sliderRef = ref<HTMLElement | null>(null)
const sliderValue = ref(50)
const isDragging = ref(false)

const handleMove = (e: MouseEvent | TouchEvent) => {
  if (!isDragging.value || !sliderRef.value) return
  
  const rect = sliderRef.value.getBoundingClientRect()
  let clientX = 0
  
  if (e instanceof MouseEvent) {
    clientX = e.clientX
  } else if (e instanceof TouchEvent) {
    clientX = e.touches[0].clientX
  }
  
  // Consider RTL
  const isRtl = languageStore.dir === 'rtl'
  
  let x = clientX - rect.left
  if (isRtl) {
    x = rect.width - x
  }
  
  let percentage = (x / rect.width) * 100
  
  // Clamp between 0 and 100
  percentage = Math.max(0, Math.min(100, percentage))
  sliderValue.value = percentage
}

const startDrag = () => { isDragging.value = true }
const stopDrag = () => { isDragging.value = false }

onMounted(() => {
  window.addEventListener('mouseup', stopDrag)
  window.addEventListener('touchend', stopDrag)
})

onUnmounted(() => {
  window.removeEventListener('mouseup', stopDrag)
  window.removeEventListener('touchend', stopDrag)
})
</script>

<template>
  <section class="section bg-bg overflow-hidden">
    <div class="container stagger-container">
      <div class="text-center mb-16 max-w-2xl mx-auto stagger-item">
        <h2 class="section-title">
          {{ $t('beforeAfter.title') }} <span class="gradient-text">{{ $t('beforeAfter.titleHighlight') }}</span>
        </h2>
        <p class="section-subtitle">{{ $t('beforeAfter.subtitle') }}</p>
      </div>

      <div class="max-w-5xl mx-auto stagger-item">
        <div 
          ref="sliderRef"
          class="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden shadow-xl cursor-ew-resize select-none"
          @mousemove="handleMove"
          @touchmove="handleMove"
          @mousedown="startDrag"
          @touchstart="startDrag"
        >
          <!-- After Image (Bottom Layer) - Represents the Painted Room -->
          <div class="absolute inset-0 bg-primary/20 flex items-center justify-center">
            <div class="w-full h-full bg-gradient-to-r from-blue-500 to-teal-400 opacity-90 relative">
              <!-- Simulate a clean, painted room -->
              <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxyZWN0IHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjA1Ii8+Cjwvc3ZnPg==')]"></div>
            </div>
          </div>
          
          <div class="absolute top-6 rtl:left-6 ltr:right-6 bg-white/20 backdrop-blur-md text-white px-4 py-1.5 rounded-full font-bold text-sm shadow-sm">
            {{ $t('beforeAfter.after') }}
          </div>

          <!-- Before Image (Top Layer, clipped) - Represents the Old Room -->
          <div 
            class="absolute inset-0 bg-gray-300 flex items-center justify-center"
            :style="{ clipPath: languageStore.dir === 'rtl' ? `inset(0 0 0 ${100 - sliderValue}%)` : `inset(0 ${100 - sliderValue}% 0 0)` }"
          >
            <div class="w-full h-full bg-gradient-to-r from-gray-400 to-gray-300 relative">
               <!-- Simulate dirty/old wall -->
               <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCI+CjxyZWN0IHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iIzAwMCIgZmlsbC1vcGFjaXR5PSIwLjA1Ii8+Cjwvc3ZnPg==')]"></div>
            </div>
            
            <div class="absolute top-6 rtl:right-6 ltr:left-6 bg-black/40 backdrop-blur-md text-white px-4 py-1.5 rounded-full font-bold text-sm shadow-sm">
              {{ $t('beforeAfter.before') }}
            </div>
          </div>

          <!-- Slider Handle -->
          <div 
            class="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10"
            :style="{ left: languageStore.dir === 'rtl' ? `${100 - sliderValue}%` : `${sliderValue}%`, transform: 'translateX(-50%)' }"
          >
            <div class="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/><path d="m15 18-6-6 6-6"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
