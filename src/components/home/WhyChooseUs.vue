<script setup lang="ts">
import { ShieldCheck, Leaf, Palette, Award, Users, Truck } from 'lucide-vue-next'

const features = [
  { id: 'quality', icon: ShieldCheck, color: 'text-primary', bg: 'bg-primary/10' },
  { id: 'eco', icon: Leaf, color: 'text-success', bg: 'bg-success/10' },
  { id: 'palette', icon: Palette, color: 'text-accent', bg: 'bg-accent/10' },
  { id: 'warranty', icon: Award, color: 'text-warning', bg: 'bg-warning/10' },
  { id: 'expert', icon: Users, color: 'text-secondary', bg: 'bg-secondary/10' },
  { id: 'fast', icon: Truck, color: 'text-primary-dark', bg: 'bg-primary-dark/10' },
]
</script>

<template>
  <section class="section bg-surface relative overflow-hidden">
    <div class="container stagger-container">
      <div class="text-center mb-16 max-w-2xl mx-auto stagger-item">
        <h2 class="section-title">
          {{ $t('whyUs.title') }} <span class="gradient-text">{{ $t('whyUs.titleHighlight') }}</span>
        </h2>
        <p class="section-subtitle">{{ $t('whyUs.subtitle') }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="feature in features" 
          :key="feature.id"
          class="card p-8 stagger-item group hover:-translate-y-2 transition-all duration-300"
        >
          <div :class="`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${feature.bg} ${feature.color}`">
            <component :is="feature.icon" class="w-7 h-7" />
          </div>
          <h3 class="text-xl font-bold font-heading mb-3">{{ $t(`whyUs.${feature.id}`) }}</h3>
          <p class="text-text-muted leading-relaxed">
            {{ $t(`whyUs.${feature.id}Desc`) }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
