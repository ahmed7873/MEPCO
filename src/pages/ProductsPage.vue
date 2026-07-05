<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { products } from '@/data/products'
import { useLanguageStore } from '@/stores/language'
import { useAnimations } from '@/composables/useAnimations'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import Pagination from '@/components/ui/Pagination.vue'
import { Search, SlidersHorizontal, X } from 'lucide-vue-next'

const languageStore = useLanguageStore()
const searchQuery = ref('')
const selectedCategory = ref('all')
const currentPage = ref(1)
const itemsPerPage = 8
const isFilterOpen = ref(false)

const categories = ['all', 'interior', 'exterior', 'specialty', 'primer']

const filteredProducts = computed(() => {
  let result = products

  // Filter by category
  if (selectedCategory.value !== 'all') {
    result = result.filter(p => p.category === selectedCategory.value)
  }

  // Filter by search
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(p => {
      const name = languageStore.locale === 'ar' ? p.nameAr : p.name
      const desc = languageStore.locale === 'ar' ? p.descriptionAr : p.description
      return name.toLowerCase().includes(query) || desc.toLowerCase().includes(query)
    })
  }

  return result
})

const totalPages = computed(() => Math.ceil(filteredProducts.value.length / itemsPerPage))

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredProducts.value.slice(start, end)
})

const getCategoryName = (cat: string) => {
  if (languageStore.locale === 'ar') {
    const map: Record<string, string> = { all: 'الكل', interior: 'داخلي', exterior: 'خارجي', specialty: 'متخصص', primer: 'أساس' }
    return map[cat] || cat
  }
  return cat.charAt(0).toUpperCase() + cat.slice(1)
}

// Reset page when filters change
const updateFilters = () => {
  currentPage.value = 1
}

const handlePageUpdate = (page: number) => {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  useAnimations()
})
</script>

<template>
  <div class="products-page min-h-screen bg-bg">
    <!-- Hero / Header -->
    <section class="pt-32 pb-8 bg-surface border-b border-border">
      <div class="container ">
        <Breadcrumb :items="[{ label: $t('nav.products') }]" class="mb-6" />
        <h1 class="text-4xl md:text-5xl font-black font-heading mb-4">
          {{ $t('products.title') }} <span class="gradient-text">{{ $t('products.titleHighlight') }}</span>
        </h1>
        <p class="text-text-muted max-w-2xl text-lg">{{ $t('products.subtitle') }}</p>
      </div>
    </section>

    <!-- Main Content -->
    <section class="section">
      <div class="container">
        <div class="flex flex-col lg:flex-row gap-8">
          
          <!-- Sidebar / Filters (Desktop) -->
          <aside class="hidden lg:block w-1/4 shrink-0 ">
            <div class="sticky top-32 card p-6">
              <h3 class="font-bold text-lg mb-4 flex items-center gap-2">
                <SlidersHorizontal class="w-5 h-5" />
                Filters
              </h3>
              
              <!-- Search -->
              <div class="mb-6 relative">
                <Search class="absolute top-1/2 -translate-y-1/2 rtl:right-3 ltr:left-3 w-4 h-4 text-text-muted" />
                <input 
                  v-model="searchQuery"
                  @input="updateFilters"
                  type="text" 
                  :placeholder="$t('products.search')"
                  class="w-full bg-surface border border-border rounded-lg rtl:pr-10 ltr:pl-10 rtl:pl-4 ltr:pr-4 py-2.5 text-sm focus:border-primary outline-none transition-colors"
                >
              </div>
              
              <!-- Categories -->
              <div>
                <h4 class="font-semibold text-sm text-text-muted mb-3 uppercase tracking-wider">Categories</h4>
                <div class="flex flex-col gap-2">
                  <button 
                    v-for="cat in categories" 
                    :key="cat"
                    @click="selectedCategory = cat; updateFilters()"
                    class="flex items-center justify-between text-left rtl:text-right px-3 py-2 rounded-lg transition-colors"
                    :class="selectedCategory === cat ? 'bg-primary text-white font-medium shadow-sm' : 'hover:bg-surface text-text'"
                  >
                    <span>{{ getCategoryName(cat) }}</span>
                    <span v-if="selectedCategory !== cat" class="text-xs bg-surface px-2 py-0.5 rounded-full border border-border">
                      {{ products.filter(p => cat === 'all' || p.category === cat).length }}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </aside>

          <!-- Mobile Filter Toggle -->
          <div class="lg:hidden flex items-center justify-between gap-4 ">
            <div class="relative flex-grow">
              <Search class="absolute top-1/2 -translate-y-1/2 rtl:right-3 ltr:left-3 w-4 h-4 text-text-muted" />
              <input 
                v-model="searchQuery"
                @input="updateFilters"
                type="text" 
                :placeholder="$t('products.search')"
                class="w-full bg-surface border border-border rounded-lg rtl:pr-10 ltr:pl-10 rtl:pl-4 ltr:pr-4 py-2.5 text-sm focus:border-primary outline-none transition-colors"
              >
            </div>
            <button 
              @click="isFilterOpen = true"
              class="w-11 h-11 flex items-center justify-center rounded-lg border border-border bg-surface text-text hover:text-primary transition-colors shrink-0"
            >
              <SlidersHorizontal class="w-5 h-5" />
            </button>
          </div>

          <!-- Product Grid -->
          <div class="w-full lg:w-3/4 flex flex-col stagger-container min-h-[500px]">
            <div v-if="paginatedProducts.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <div v-for="product in paginatedProducts" :key="product.id" class="stagger-item">
                <ProductCard :product="product" />
              </div>
            </div>
            
            <div v-else class="flex flex-col items-center justify-center py-20 text-center ">
              <div class="w-20 h-20 bg-surface rounded-full flex items-center justify-center text-text-muted mb-4">
                <Search class="w-8 h-8" />
              </div>
              <h3 class="text-xl font-bold mb-2">No products found</h3>
              <p class="text-text-muted">{{ $t('products.noResults') }}</p>
              <button @click="searchQuery = ''; selectedCategory = 'all'" class="btn btn-secondary mt-6">
                Clear Filters
              </button>
            </div>

            <!-- Pagination -->
            <div class="mt-auto  border-t border-border pt-8 flex justify-center">
              <Pagination 
                v-if="totalPages > 1"
                :current-page="currentPage" 
                :total-pages="totalPages" 
                @update:page="handlePageUpdate" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mobile Filter Sidebar -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform translate-x-full opacity-0"
      enter-to-class="transform translate-x-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform translate-x-0 opacity-100"
      leave-to-class="transform translate-x-full opacity-0"
    >
      <div v-if="isFilterOpen" class="fixed inset-0 z-modal lg:hidden">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="isFilterOpen = false"></div>
        <div class="absolute top-20 bottom-0 rtl:left-0 ltr:right-0 w-80 bg-bg p-6 flex flex-col shadow-2xl">
          <div class="flex items-center justify-between mb-8">
            <h3 class="font-bold text-lg flex items-center gap-2">
              <SlidersHorizontal class="w-5 h-5" />
              Filters
            </h3>
            <button @click="isFilterOpen = false" class="p-2 text-text-muted hover:text-text rounded-full hover:bg-surface transition-colors">
              <X class="w-5 h-5" />
            </button>
          </div>
          
          <h4 class="font-semibold text-sm text-text-muted mb-3 uppercase tracking-wider">Categories</h4>
          <div class="flex flex-col gap-2">
            <button 
              v-for="cat in categories" 
              :key="cat"
              @click="selectedCategory = cat; updateFilters(); isFilterOpen = false"
              class="flex items-center justify-between text-left rtl:text-right px-3 py-3 rounded-lg transition-colors border"
              :class="selectedCategory === cat ? 'bg-primary border-primary text-white font-medium shadow-sm' : 'bg-surface border-border hover:border-primary text-text'"
            >
              <span>{{ getCategoryName(cat) }}</span>
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>
