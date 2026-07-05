<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'

defineProps<{
  items: { label: string; to?: string }[]
}>()
</script>

<template>
  <nav class="flex items-center text-sm" aria-label="Breadcrumb">
    <ol class="flex items-center gap-2">
      <li class="flex items-center">
        <router-link 
          to="/" 
          class="text-text-muted hover:text-primary transition-colors"
        >
          {{ $t('nav.home') }}
        </router-link>
      </li>
      
      <li 
        v-for="(item, index) in items" 
        :key="index"
        class="flex items-center gap-2"
      >
        <ChevronRight class="w-4 h-4 text-text-muted/50 rtl:rotate-180" />
        <router-link 
          v-if="item.to" 
          :to="item.to"
          class="text-text-muted hover:text-primary transition-colors"
        >
          {{ item.label }}
        </router-link>
        <span 
          v-else 
          class="text-text font-medium truncate max-w-[150px] sm:max-w-xs"
          aria-current="page"
        >
          {{ item.label }}
        </span>
      </li>
    </ol>
  </nav>
</template>
