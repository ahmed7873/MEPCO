<script setup lang="ts">
const images = [
  { id: 1, color: '#2563EB', title: 'Ocean Blue Living', span: 'col-span-2 row-span-2' },
  { id: 2, color: '#10B981', title: 'Emerald Kitchen', span: 'col-span-1 row-span-1' },
  { id: 3, color: '#F59E0B', title: 'Sunset Bedroom', span: 'col-span-1 row-span-2' },
  { id: 4, color: '#7C3AED', title: 'Purple Accent', span: 'col-span-1 row-span-1' },
  { id: 5, color: '#EF4444', title: 'Ruby Dining', span: 'col-span-2 row-span-1' },
]
</script>

<template>
  <section class="section bg-surface overflow-hidden">
    <div class="container stagger-container">
      <div class="text-center mb-16 max-w-2xl mx-auto stagger-item">
        <h2 class="section-title">
          {{ $t('gallery.title') }} <span class="gradient-text">{{ $t('gallery.titleHighlight') }}</span>
        </h2>
        <p class="section-subtitle">{{ $t('gallery.subtitle') }}</p>
      </div>

      <!-- Masonry-like Grid using CSS Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[150px] md:auto-rows-[200px]">
        <div 
          v-for="img in images" 
          :key="img.id"
          class="group relative rounded-2xl overflow-hidden stagger-item shadow-sm hover:shadow-xl transition-all duration-500"
          :class="img.span"
        >
          <!-- Abstract representation of room images using gradients -->
          <div class="absolute inset-0 opacity-80 mix-blend-multiply dark:mix-blend-screen transition-transform duration-700 group-hover:scale-110" :style="{ background: `linear-gradient(45deg, ${img.color}, transparent)` }"></div>
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
          
          <div class="absolute inset-0 p-6 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <h3 class="text-white font-heading font-bold text-xl drop-shadow-md">{{ img.title }}</h3>
            <div class="w-0 h-1 bg-white mt-3 transition-all duration-500 group-hover:w-12 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
