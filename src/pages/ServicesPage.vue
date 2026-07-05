<script setup lang="ts">
import { onMounted } from 'vue'
import { useAnimations } from '@/composables/useAnimations'
import { services } from '@/data/services'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import ServiceCard from '@/components/ui/ServiceCard.vue'
import FaqAccordion from '@/components/ui/FaqAccordion.vue'
import { PaintRoller, Clock, ShieldCheck, Headphones } from 'lucide-vue-next'

const steps = [
  { id: 1, key: 'step1', icon: Headphones, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { id: 2, key: 'step2', icon: PaintRoller, color: 'text-teal-500', bg: 'bg-teal-500/10' },
  { id: 3, key: 'step3', icon: ShieldCheck, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  { id: 4, key: 'step4', icon: Clock, color: 'text-green-500', bg: 'bg-green-500/10' },
]

onMounted(() => {
  useAnimations()
})
</script>

<template>
  <div class="services-page min-h-screen bg-bg">
    <!-- Hero -->
    <section class="pt-32 pb-20 bg-surface border-b border-border relative overflow-hidden">
      <div class="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      <div class="container relative z-10  text-center max-w-3xl">
        <Breadcrumb :items="[{ label: $t('nav.services') }]" class="mb-6 justify-center" />
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-black font-heading mb-6">
          {{ $t('servicesPage.title') }} <span class="gradient-text">{{ $t('servicesPage.titleHighlight') }}</span>
        </h1>
        <p class="text-text-muted text-lg md:text-xl">{{ $t('servicesPage.subtitle') }}</p>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="section pt-24 pb-12">
      <div class="container stagger-container">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="service in services" :key="service.id" class="stagger-item h-full">
            <ServiceCard :service="service" />
          </div>
        </div>
      </div>
    </section>

    <!-- Process Timeline -->
    <section class="section bg-surface">
      <div class="container stagger-container">
        <div class="text-center mb-20 max-w-2xl mx-auto stagger-item">
          <h2 class="section-title">{{ $t('servicesPage.process') }}</h2>
          <p class="section-subtitle mb-0">{{ $t('servicesPage.processSubtitle') }}</p>
        </div>

        <div class="relative max-w-5xl mx-auto">
          <!-- Connecting Line -->
          <div class="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500/20 via-teal-500/20 to-orange-500/20 -translate-y-1/2 hidden md:block"></div>
          
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-10">
            <div v-for="step in steps" :key="step.id" class="stagger-item flex flex-col items-center text-center">
              <div 
                class="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-xl bg-white dark:bg-card border border-border relative group transition-transform duration-300 hover:scale-110 hover:-rotate-3"
              >
                <div class="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-text text-bg flex items-center justify-center font-bold text-sm z-10 shadow-md">
                  {{ step.id }}
                </div>
                <div :class="`w-12 h-12 rounded-xl flex items-center justify-center ${step.bg} ${step.color}`">
                  <component :is="step.icon" class="w-6 h-6" />
                </div>
              </div>
              
              <h3 class="text-xl font-bold font-heading mb-2">{{ $t(`servicesPage.${step.key}`) }}</h3>
              <p class="text-sm text-text-muted max-w-[200px]">{{ $t(`servicesPage.${step.key}Desc`) }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="section pb-24">
      <div class="container ">
        <div class="max-w-3xl mx-auto">
          <div class="text-center mb-12">
            <h2 class="section-title">{{ $t('servicesPage.faq') }}</h2>
          </div>
          <FaqAccordion />
        </div>
      </div>
    </section>
  </div>
</template>
