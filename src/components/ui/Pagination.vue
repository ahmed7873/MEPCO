<script setup lang="ts">
import { computed } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const props = defineProps<{
  currentPage: number
  totalPages: number
}>()

const emit = defineEmits<{
  (e: 'update:page', page: number): void
}>()

const pages = computed(() => {
  const range = []
  for (let i = 1; i <= props.totalPages; i++) {
    if (
      i === 1 || 
      i === props.totalPages || 
      (i >= props.currentPage - 1 && i <= props.currentPage + 1)
    ) {
      range.push(i)
    } else if (i === props.currentPage - 2 || i === props.currentPage + 2) {
      range.push('...')
    }
  }
  return range.filter((val, index, arr) => arr.indexOf(val) === index)
})
</script>

<template>
  <div v-if="totalPages > 1" class="flex items-center justify-center gap-2">
    <button
      @click="emit('update:page', currentPage - 1)"
      :disabled="currentPage === 1"
      class="w-10 h-10 flex items-center justify-center rounded-lg border border-border text-text hover:border-primary hover:text-primary disabled:opacity-50 disabled:pointer-events-none transition-colors"
      aria-label="Previous Page"
    >
      <ChevronLeft class="w-5 h-5 rtl:rotate-180" />
    </button>
    
    <template v-for="(page, i) in pages" :key="i">
      <button
        v-if="page !== '...'"
        @click="emit('update:page', page as number)"
        class="w-10 h-10 flex items-center justify-center rounded-lg border font-medium transition-colors"
        :class="page === currentPage ? 'bg-primary border-primary text-white' : 'border-border text-text hover:border-primary hover:text-primary'"
      >
        {{ page }}
      </button>
      <span v-else class="w-10 h-10 flex items-center justify-center text-text-muted">
        ...
      </span>
    </template>
    
    <button
      @click="emit('update:page', currentPage + 1)"
      :disabled="currentPage === totalPages"
      class="w-10 h-10 flex items-center justify-center rounded-lg border border-border text-text hover:border-primary hover:text-primary disabled:opacity-50 disabled:pointer-events-none transition-colors"
      aria-label="Next Page"
    >
      <ChevronRight class="w-5 h-5 rtl:rotate-180" />
    </button>
  </div>
</template>
