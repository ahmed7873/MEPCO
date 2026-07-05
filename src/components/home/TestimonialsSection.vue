<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { testimonials } from '@/data/testimonials'
import { useLanguageStore } from '@/stores/language'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-vue-next'

const languageStore = useLanguageStore()
const currentIndex = ref(0)
let autoplayInterval: ReturnType<typeof setInterval>

const next = () => {
  currentIndex.value = (currentIndex.value + 1) % testimonials.length
}

const prev = () => {
  currentIndex.value = (currentIndex.value - 1 + testimonials.length) % testimonials.length
}

const goTo = (index: number) => {
  currentIndex.value = index
}

const startAutoplay = () => {
  autoplayInterval = setInterval(next, 5000)
}

const stopAutoplay = () => {
  clearInterval(autoplayInterval)
}

onMounted(() => {
  startAutoplay()
})

onUnmounted(() => {
  stopAutoplay()
})
</script>

<template>
  <section class="section bg-surface relative overflow-hidden">
    <div class="container stagger-container">
      <div class="text-center mb-16 max-w-2xl mx-auto stagger-item">
        <h2 class="section-title">
          {{ $t('testimonials.title') }} <span class="gradient-text">{{ $t('testimonials.titleHighlight') }}</span>
        </h2>
        <p class="section-subtitle">{{ $t('testimonials.subtitle') }}</p>
      </div>

      <div class="max-w-4xl mx-auto relative stagger-item">
        <div 
          class="relative bg-white dark:bg-card rounded-3xl p-8 md:p-12 shadow-xl border border-border overflow-hidden"
          @mouseenter="stopAutoplay"
          @mouseleave="startAutoplay"
        >
          <!-- Big Quote Icon -->
          <Quote class="absolute top-6 rtl:left-8 ltr:right-8 w-24 h-24 text-primary/5 rotate-180" />
          
          <div class="relative z-10 min-h-[200px] flex flex-col justify-center">
            <Transition name="fade" mode="out-in">
              <div :key="currentIndex" class="flex flex-col items-center text-center">
                
                <div class="flex items-center gap-1 mb-6 text-warning">
                  <Star v-for="i in 5" :key="i" class="w-5 h-5" :class="i <= testimonials[currentIndex].rating ? 'fill-current' : 'text-border fill-transparent'" />
                </div>
                
                <p class="text-xl md:text-2xl font-medium text-text mb-8 italic leading-relaxed">
                  "{{ languageStore.locale === 'ar' ? testimonials[currentIndex].contentAr : testimonials[currentIndex].content }}"
                </p>
                
                <div class="flex items-center gap-4">
                  <img :src="testimonials[currentIndex].avatar" :alt="testimonials[currentIndex].name" class="w-14 h-14 rounded-full border-2 border-primary object-cover" />
                  <div class="text-left rtl:text-right">
                    <h4 class="font-bold font-heading text-lg">{{ languageStore.locale === 'ar' ? testimonials[currentIndex].nameAr : testimonials[currentIndex].name }}</h4>
                    <p class="text-sm text-text-muted">{{ languageStore.locale === 'ar' ? testimonials[currentIndex].roleAr : testimonials[currentIndex].role }}</p>
                  </div>
                </div>
              </div>
            </Transition>
          </div>
        </div>

        <!-- Controls -->
        <div class="flex items-center justify-center gap-6 mt-8">
          <button @click="prev" class="w-10 h-10 rounded-full bg-white dark:bg-card border border-border flex items-center justify-center text-text hover:text-primary hover:border-primary transition-colors shadow-sm" aria-label="Previous testimonial">
            <ChevronLeft class="w-5 h-5 rtl:rotate-180" />
          </button>
          
          <div class="flex gap-2">
            <button 
              v-for="(_, index) in testimonials" 
              :key="index"
              @click="goTo(index)"
              class="w-3 h-3 rounded-full transition-all duration-300"
              :class="index === currentIndex ? 'bg-primary scale-125' : 'bg-border hover:bg-primary/50'"
              :aria-label="`Go to testimonial ${index + 1}`"
            ></button>
          </div>
          
          <button @click="next" class="w-10 h-10 rounded-full bg-white dark:bg-card border border-border flex items-center justify-center text-text hover:text-primary hover:border-primary transition-colors shadow-sm" aria-label="Next testimonial">
            <ChevronRight class="w-5 h-5 rtl:rotate-180" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
