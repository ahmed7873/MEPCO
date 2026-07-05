<script setup lang="ts">
import { computed } from 'vue'
import { useLanguageStore } from '@/stores/language'
import type { Product } from '@/data/products'
import { Star, ShoppingCart, ArrowRight } from 'lucide-vue-next'

const props = defineProps<{
  product: Product
}>()

const languageStore = useLanguageStore()

const name = computed(() => languageStore.locale === 'ar' ? props.product.nameAr : props.product.name)
const description = computed(() => languageStore.locale === 'ar' ? props.product.descriptionAr : props.product.description)
const categoryText = computed(() => {
  const cat = props.product.category
  if (languageStore.locale === 'ar') {
    const map: Record<string, string> = { interior: 'داخلي', exterior: 'خارجي', specialty: 'متخصص', primer: 'أساس' }
    return map[cat]
  }
  return cat.charAt(0).toUpperCase() + cat.slice(1)
})
</script>

<template>
  <div class="card group flex flex-col h-full bg-white dark:bg-card">
    <!-- Image/Color placeholder -->
    <div class="relative h-56 w-full overflow-hidden p-6 flex items-center justify-center bg-surface">
      <img :src="product.image" :alt="product.name" class="w-full h-full object-cover">
      <!-- Simulated paint can -->
      <!-- <div 
        class="w-32 h-40 rounded-lg shadow-xl relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
        :style="{ background: product.gradient }"
      >
        <div class="absolute top-0 inset-x-0 h-4 bg-white/20 rounded-t-lg"></div>
        <div class="absolute inset-x-4 top-1/2 -translate-y-1/2 bg-white rounded-md p-2 text-center">
          <div class="text-[10px] font-bold text-gray-800 uppercase tracking-wider">ColorCraft</div>
          <div class="text-xs font-bold text-gray-900 truncate mt-1">{{ product.name.split(' ')[0] }}</div>
        </div>
      </div> -->
      
      <!-- Color splash background -->
      <div 
        class="absolute inset-0 opacity-20 blur-2xl rounded-full scale-150 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12"
        :style="{ background: product.color }"
      ></div>
      
      <!-- Badges -->
      <div class="absolute top-4 rtl:right-4 ltr:left-4 flex flex-col gap-2 z-20">
        <span v-if="product.isNew" class="px-2 py-1 bg-accent text-white text-xs font-bold rounded shadow-sm">NEW</span>
        <span v-if="product.isBestseller" class="px-2 py-1 bg-warning text-white text-xs font-bold rounded shadow-sm">BESTSELLER</span>
      </div>
    </div>

    <!-- Content -->
    <div class="p-6 flex flex-col flex-grow">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs font-medium text-primary uppercase tracking-wider bg-primary/10 px-2 py-1 rounded-full">
          {{ categoryText }}
        </span>
        <div class="flex items-center gap-1 text-warning">
          <Star class="w-4 h-4 fill-current" />
          <span class="text-sm font-bold text-text">{{ product.rating }}</span>
        </div>
      </div>
      
      <h3 class="font-heading font-bold text-xl mb-2 line-clamp-1 group-hover:text-primary transition-colors">
        <router-link :to="`/products/${product.id}`" class="courser-pointer">
          {{ name }}
        </router-link>
      </h3>
      
      <p class="text-text-muted text-sm line-clamp-2 mb-6 flex-grow">
        {{ description }}
      </p>
      
      <!-- <div class="flex items-end justify-between mt-auto">
        <div>
          <span class="text-2xl font-bold text-text">${{ product.price }}</span>
          <span v-if="product.originalPrice" class="ml-2 text-sm text-text-muted line-through rtl:ml-0 rtl:mr-2">
            ${{ product.originalPrice }}
          </span>
        </div>
        
        <button 
          class="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center text-text hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 relative z-20 shadow-sm hover:shadow-md"
          :aria-label="$t('products.addToCart')"
        >
          <ShoppingCart class="w-5 h-5" />
        </button>
      </div> -->
    </div>
  </div>
</template>
