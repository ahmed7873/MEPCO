<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProductById, getRelatedProducts } from '@/data/products'
import { useLanguageStore } from '@/stores/language'
import { useAnimations } from '@/composables/useAnimations'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import { Star, ShoppingCart, Check, FileText, MessageSquare, ArrowLeft } from 'lucide-vue-next'
import Lens from '@/components/ui/lens/Lens.vue'

const route = useRoute()
const router = useRouter()
const languageStore = useLanguageStore()

const productId = computed(() => Number(route.params.id))
const product = computed(() => getProductById(productId.value))
const relatedProducts = computed(() => getRelatedProducts(productId.value, 4))

const selectedSize = ref('')
const selectedImageIndex = ref(0)

const galleryImages = computed(() => {
  if (!product.value) return []
  return [product.value.image, ...product.value.images]
})

const selectedImage = computed(() => galleryImages.value[selectedImageIndex.value] ?? '')

watch(product, (newProduct) => {
  selectedImageIndex.value = 0
  if (newProduct && newProduct.sizes.length > 0) {
    selectedSize.value = newProduct.sizes[0]
  }
}, { immediate: true })

onMounted(() => {
  console.log(product.value)
  if (!product.value) {
    router.push('/products')
    return
  }
  useAnimations()
})

const getLocalized = (key: 'name' | 'description' | 'features') => {
  if (!product.value) return ''
  const isAr = languageStore.locale === 'ar'
  if (key === 'name') return isAr ? product.value.nameAr : product.value.name
  if (key === 'description') return isAr ? product.value.descriptionAr : product.value.description
  if (key === 'features') return isAr ? product.value.featuresAr : product.value.features
  return ''
}

const hovering = ref(false);

function setHovering(value: boolean) {
  hovering.value = value;
}
</script>

<template>
  <main class="product-detail-page bg-bg min-h-screen">
    <div v-if="product" class="pb-20">
      <div class="bg-surface border-b border-border pt-32 pb-6">
        <div class="container ">
          <router-link to="/products"
            class="inline-flex items-center gap-2 text-text-muted hover:text-primary transition-colors mb-6 text-sm">
            <ArrowLeft class="w-4 h-4 rtl:rotate-180" />
            {{ $t('productDetail.backToProducts') }}
          </router-link>
          <Breadcrumb
            :items="[{ label: $t('nav.products'), to: '/products' }, { label: getLocalized('name') as string }]" />
        </div>
      </div>

      <div class="container pt-12">
        <div class="flex flex-col lg:flex-row gap-12 mb-20">

          <!-- Left: Image Gallery -->
          <div class="w-full lg:w-1/2 flex flex-col gap-4">

            <div
              class="relative aspect-square md:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden bg-surface border border-border shadow-sm">
              <Lens :hovering="hovering" :zoom-factor="1.5" :lens-size="170" :is-static="false"
                @hover-update="setHovering">
                <img :src="selectedImage" :alt="getLocalized('name') as string"
                  class="w-full h-full object-contain p-4" />
              </Lens>
              <div class="absolute top-6 rtl:right-6 ltr:left-6 flex flex-col gap-2 z-20">
                <span v-if="product.isNew"
                  class="px-3 py-1 bg-accent text-white text-sm font-bold rounded shadow-sm">NEW</span>
                <span v-if="product.isBestseller"
                  class="px-3 py-1 bg-warning text-white text-sm font-bold rounded shadow-sm">BESTSELLER</span>
              </div>
            </div>

            <!-- Thumbnails -->
            <div class="grid grid-cols-4 gap-4">
              <button v-for="(img, index) in galleryImages" :key="index" type="button"
                class="aspect-square rounded-xl border-2 cursor-pointer bg-surface overflow-hidden transition-colors"
                :class="index === selectedImageIndex ? 'border-primary' : 'border-border hover:border-primary/50'"
                :aria-label="`View image ${index + 1}`" @click="selectedImageIndex = index">
                <img :src="img" :alt="`${getLocalized('name')} ${index + 1}`" class="w-full h-full object-cover" />
              </button>
            </div>
          </div>

          <!-- Right: Sticky Info Panel -->
          <div class="w-full lg:w-1/2 ">
            <div class="lg:sticky lg:top-32">
              <div class="flex items-center gap-4 mb-4">
                <span
                  class="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full">
                  {{ languageStore.locale === 'ar' ? (product.category === 'interior' ? 'داخلي' : product.category ===
                    'exterior' ? 'خارجي' : product.category === 'specialty' ? 'متخصص' : 'أساس') : product.category }}
                </span>
                <div class="flex items-center gap-1 text-warning">
                  <Star class="w-5 h-5 fill-current" />
                  <span class="font-bold text-text ml-1">{{ product.rating }}</span>
                  <span class="text-text-muted text-sm ml-1">({{ product.reviews }} reviews)</span>
                </div>
              </div>

              <h1 class="text-3xl md:text-4xl lg:text-5xl font-black font-heading mb-6">{{ getLocalized('name') }}</h1>

              <!-- <div class="flex items-end gap-4 mb-8">
                <span class="text-4xl font-bold text-text">${{ product.price }}</span>
                <span v-if="product.originalPrice" class="text-xl text-text-muted line-through mb-1">
                  ${{ product.originalPrice }}
                </span>
              </div> -->

              <p class="text-lg text-text-muted mb-8 leading-relaxed">
                {{ getLocalized('description') }}
              </p>

              <!-- Sizes -->
              <div class="mb-8">
                <h3 class="font-bold mb-4">{{ $t('productDetail.size') }}</h3>
                <div class="flex flex-wrap gap-3">
                  <button v-for="size in product.sizes" :key="size" @click="selectedSize = size"
                    class="px-5 py-2.5 rounded-lg border font-medium transition-colors"
                    :class="selectedSize === size ? 'border-primary bg-primary/5 text-primary shadow-sm' : 'border-border text-text hover:border-primary/50'">
                    {{ size }}
                  </button>
                </div>
              </div>

              <!-- Action Buttons -->
              <!-- <div class="flex flex-col sm:flex-row gap-4 mb-10 pt-6 border-t border-border">
                <button
                  class="btn btn-primary btn-lg flex-grow justify-center shadow-lg shadow-primary/20 hover:shadow-primary/40">
                  <ShoppingCart class="w-5 h-5" />
                  {{ $t('products.addToCart') }}
                </button>
                <button class="btn btn-secondary btn-lg justify-center bg-surface">
                  <MessageSquare class="w-5 h-5" />
                  {{ $t('productDetail.requestQuote') }}
                </button>
              </div> -->

              <div class="flex items-center gap-6">
                <button
                  class="flex items-center gap-2 text-text-muted hover:text-primary transition-colors text-sm font-medium">
                  <FileText class="w-4 h-4" />
                  {{ $t('productDetail.downloadPdf') }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Specs and Features -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 ">
          <!-- Specs Table -->
          <div class="card p-8">
            <h2 class="text-2xl font-bold font-heading mb-6">{{ $t('productDetail.specifications') }}</h2>
            <div class="divide-y divide-border">
              <div class="py-4 flex justify-between items-center">
                <span class="text-text-muted">{{ $t('productDetail.coverage') }}</span>
                <span class="font-medium text-text">{{ product.coverage }}</span>
              </div>
              <div class="py-4 flex justify-between items-center">
                <span class="text-text-muted">{{ $t('productDetail.dryTime') }}</span>
                <span class="font-medium text-text">{{ product.dryTime }}</span>
              </div>
              <div class="py-4 flex justify-between items-center">
                <span class="text-text-muted">{{ $t('productDetail.finish') }}</span>
                <span class="font-medium text-text">{{ product.finish }}</span>
              </div>
              <div class="py-4 flex justify-between items-center">
                <span class="text-text-muted">{{ $t('productDetail.base') }}</span>
                <span class="font-medium text-text">{{ product.base }}</span>
              </div>
              <div class="py-4 flex justify-between items-center">
                <span class="text-text-muted">{{ $t('productDetail.voc') }}</span>
                <span class="font-medium text-text">{{ product.voc }}</span>
              </div>
            </div>
          </div>

          <!-- Features List -->
          <div class="card p-8 bg-surface border-none shadow-none">
            <h2 class="text-2xl font-bold font-heading mb-6">{{ $t('productDetail.features') }}</h2>
            <ul class="flex flex-col gap-4">
              <li v-for="(feature, index) in (getLocalized('features') as string[])" :key="index"
                class="flex items-start gap-3">
                <div
                  class="mt-0.5 shrink-0 w-6 h-6 rounded-full bg-success/20 flex items-center justify-center text-success">
                  <Check class="w-4 h-4" />
                </div>
                <span class="text-lg text-text">{{ feature }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Related Products -->
        <div v-if="relatedProducts.length > 0" class="stagger-container mb-12">
          <h2 class="text-3xl font-bold font-heading mb-8 stagger-item">{{ $t('productDetail.related') }}</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div v-for="related in relatedProducts" :key="related.id" class="stagger-item h-full">
              <ProductCard :product="related" />
            </div>
          </div>
        </div>
      </div>

      <!-- Loading/Error State -->
    </div>
    <div v-else class="flex flex-col items-center justify-center min-h-[60vh]">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
      <p class="text-text-muted">Loading product details...</p>
    </div>

  </main>
</template>
