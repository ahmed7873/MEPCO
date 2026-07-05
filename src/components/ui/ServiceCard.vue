<script setup lang="ts">
import { computed } from 'vue'
import { useLanguageStore } from '@/stores/language'
import type { Service } from '@/data/services'
import { Palette, Paintbrush2, Home, CheckCircle2 } from 'lucide-vue-next'

const props = defineProps<{
  service: Service
}>()

const languageStore = useLanguageStore()

const title = computed(() => languageStore.locale === 'ar' ? props.service.titleAr : props.service.title)
const description = computed(() => languageStore.locale === 'ar' ? props.service.descriptionAr : props.service.description)
const features = computed(() => languageStore.locale === 'ar' ? props.service.featuresAr : props.service.features)

// Map icon strings to actual components
const iconMap: Record<string, any> = {
  'Palette': Palette,
  'Paintbrush2': Paintbrush2,
  'Home': Home
}

const IconComponent = computed(() => iconMap[props.service.icon] || Palette)
</script>

<template>
  <div class="card p-8 group h-full flex flex-col hover:-translate-y-2 transition-all duration-300">
    <div class="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
      <component :is="IconComponent" class="w-8 h-8" />
    </div>
    
    <h3 class="text-2xl font-bold font-heading mb-4">{{ title }}</h3>
    <p class="text-text-muted mb-6 flex-grow leading-relaxed">{{ description }}</p>
    
    <ul class="flex flex-col gap-3 mb-8">
      <li v-for="(feature, index) in features" :key="index" class="flex items-start gap-3 text-sm text-text-muted">
        <CheckCircle2 class="w-5 h-5 text-accent shrink-0" />
        <span>{{ feature }}</span>
      </li>
    </ul>
    
    <router-link to="/services" class="btn btn-secondary w-full group-hover:border-primary group-hover:text-primary mt-auto">
      {{ $t('common.learnMore') }}
    </router-link>
  </div>
</template>
