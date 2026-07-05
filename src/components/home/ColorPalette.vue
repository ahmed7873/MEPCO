<script setup lang="ts">
import { ref } from 'vue'
import { Copy, Check } from 'lucide-vue-next'

const palettes = [
  { id: 'cool', name: 'Ocean Breeze', colors: ['#0f172a', '#1e3a8a', '#3b82f6', '#93c5fd', '#eff6ff'] },
  { id: 'warm', name: 'Desert Sunset', colors: ['#451a03', '#9a3412', '#f97316', '#fdba74', '#fff7ed'] },
  { id: 'earth', name: 'Forest Walk', colors: ['#064e3b', '#047857', '#10b981', '#6ee7b7', '#ecfdf5'] },
  { id: 'neutral', name: 'Urban Minimalist', colors: ['#171717', '#525252', '#a3a3a3', '#e5e5e5', '#fafafa'] },
]

const activePalette = ref(palettes[0])
const selectedColor = ref(activePalette.value.colors[2])
const isCopied = ref(false)

const selectPalette = (palette: typeof palettes[0]) => {
  activePalette.value = palette
  selectedColor.value = palette.colors[2]
}

const copyColor = () => {
  navigator.clipboard.writeText(selectedColor.value)
  isCopied.value = true
  setTimeout(() => {
    isCopied.value = false
  }, 2000)
}
</script>

<template>
  <section class="section bg-surface overflow-hidden">
    <div class="container stagger-container">
      <div class="text-center mb-16 max-w-2xl mx-auto stagger-item">
        <h2 class="section-title">
          {{ $t('palette.title') }} <span class="gradient-text">{{ $t('palette.titleHighlight') }}</span>
        </h2>
        <p class="section-subtitle">{{ $t('palette.subtitle') }}</p>
      </div>

      <div class="flex flex-col lg:flex-row gap-12 items-center stagger-item">
        <!-- Palette Selector -->
        <div class="w-full lg:w-1/3 flex flex-col gap-4">
          <button 
            v-for="palette in palettes" 
            :key="palette.id"
            @click="selectPalette(palette)"
            class="p-4 rounded-xl border text-left rtl:text-right transition-all duration-300 flex items-center justify-between group"
            :class="activePalette.id === palette.id ? 'bg-primary border-primary text-white shadow-md' : 'bg-white dark:bg-card border-border hover:border-primary/50 text-text'"
          >
            <span class="font-bold">{{ palette.name }}</span>
            <div class="flex">
              <div 
                v-for="color in palette.colors.slice(1, 4)" 
                :key="color"
                class="w-6 h-6 rounded-full -ml-2 rtl:-ml-0 rtl:-mr-2 border-2 border-white dark:border-card group-hover:border-primary transition-colors"
                :style="{ backgroundColor: color }"
              ></div>
            </div>
          </button>
        </div>

        <!-- Color Display -->
        <div class="w-full lg:w-2/3">
          <div class="card p-8 flex flex-col md:flex-row gap-8 items-center bg-white dark:bg-card">
            <!-- Large Color Preview -->
            <div 
              class="w-full md:w-1/2 aspect-square rounded-2xl shadow-inner transition-colors duration-500 relative flex items-center justify-center overflow-hidden group"
              :style="{ backgroundColor: selectedColor }"
            >
              <div class="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent opacity-50"></div>
              
              <button 
                @click="copyColor"
                class="bg-white/20 hover:bg-white/40 backdrop-blur-md border border-white/40 text-white px-4 py-2 rounded-lg flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
              >
                <Check v-if="isCopied" class="w-4 h-4" />
                <Copy v-else class="w-4 h-4" />
                {{ isCopied ? $t('palette.copied') : $t('palette.copyCode') }}
              </button>
            </div>

            <!-- Color Swatches -->
            <div class="w-full md:w-1/2 flex flex-col gap-6">
              <div>
                <h3 class="text-sm font-medium text-text-muted uppercase tracking-wider mb-2">{{ $t('palette.selected') }}</h3>
                <div class="text-3xl font-bold font-mono text-text uppercase">{{ selectedColor }}</div>
              </div>
              
              <div class="flex flex-col gap-3">
                <div 
                  v-for="(color, index) in activePalette.colors" 
                  :key="index"
                  @click="selectedColor = color"
                  class="flex items-center gap-4 p-3 rounded-lg cursor-pointer transition-all duration-300"
                  :class="selectedColor === color ? 'bg-primary/5 border border-primary/20' : 'hover:bg-surface border border-transparent'"
                >
                  <div 
                    class="w-12 h-12 rounded-lg shadow-sm transition-transform duration-300"
                    :class="selectedColor === color ? 'scale-110 ring-2 ring-offset-2 ring-primary dark:ring-offset-card' : ''"
                    :style="{ backgroundColor: color }"
                  ></div>
                  <div class="flex-grow">
                    <div class="font-mono text-sm text-text font-bold uppercase">{{ color }}</div>
                    <div class="text-xs text-text-muted">Shade {{ index + 1 }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
