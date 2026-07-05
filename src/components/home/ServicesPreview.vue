<script setup lang="ts">
import { services } from '@/data/services'
import ServiceCard from '../ui/ServiceCard.vue'
</script>

<template>
  <section class="section bg-bg relative overflow-hidden">
    <!-- Decorative -->
    <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

    <div class="container stagger-container relative z-10">
      <div class="text-center mb-16 max-w-2xl mx-auto stagger-item">
        <h2 class="section-title">
          {{ $t('services.title') }} <span class="gradient-text">{{ $t('services.titleHighlight') }}</span>
        </h2>
        <p class="section-subtitle">{{ $t('services.subtitle') }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div v-for="service in services" :key="service.id" class="stagger-item h-full">
          <ServiceCard :service="service" />
        </div>
      </div>
    </div>
  </section>
</template>
