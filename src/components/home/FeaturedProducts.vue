<script setup lang="ts">
import { getFeaturedProducts } from '@/data/products'
import ProductCard from '../ui/ProductCard.vue'
import { ArrowRight } from 'lucide-vue-next'

const featuredProducts = getFeaturedProducts().slice(0, 4)
</script>

<template>
  <section class="section bg-bg relative">
    <div class="container stagger-container">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 stagger-item">
        <div class="max-w-2xl">
          <h2 class="section-title text-left mb-4">
            {{ $t('featured.title') }} <span class="gradient-text">{{ $t('featured.titleHighlight') }}</span>
          </h2>
          <p class="text-text-muted text-lg">{{ $t('featured.subtitle') }}</p>
        </div>
        
        <router-link to="/products" class="btn btn-secondary group shrink-0">
          {{ $t('featured.viewAll') }}
          <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
        </router-link>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div v-for="product in featuredProducts" :key="product.id" class="stagger-item h-full">
          <ProductCard :product="product" />
        </div>
      </div>
    </div>
  </section>
</template>
