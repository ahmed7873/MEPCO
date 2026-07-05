<script setup lang="ts">
import { Building, Factory, PaintBucket, ShieldCheck, Gem } from 'lucide-vue-next'

const partners = [
  { id: 1, name: 'BuildCorp', icon: Building },
  { id: 2, name: 'EcoPaint', icon: Leaf },
  { id: 3, name: 'ProCoatings', icon: Factory },
  { id: 4, name: 'ColorTech', icon: PaintBucket },
  { id: 5, name: 'ShieldMax', icon: ShieldCheck },
  { id: 6, name: 'PremiumHome', icon: Gem },
]
</script>

<script lang="ts">
import { Leaf } from 'lucide-vue-next'
export default {}
</script>

<template>
  <section class="py-12 bg-white dark:bg-card border-y border-border overflow-hidden">
    <div class="container">
      <div class="text-center mb-8">
        <h3 class="text-sm font-bold text-text-muted uppercase tracking-widest">
          {{ $t('partners.title') }} <span class="text-primary">{{ $t('partners.titleHighlight') }}</span>
        </h3>
      </div>
      
      <div class="relative w-full overflow-hidden flex flex-col items-center">
        <!-- CSS Marquee Animation -->
        <div class="flex items-center gap-16 md:gap-24 animate-[shimmer_20s_linear_infinite] whitespace-nowrap" style="animation: scroll 30s linear infinite;">
          <!-- Duplicate for seamless loop -->
          <div class="flex items-center gap-16 md:gap-24 shrink-0">
            <div 
              v-for="partner in partners" 
              :key="`a-${partner.id}`"
              class="flex items-center gap-3 text-text-muted hover:text-primary transition-colors duration-300 grayscale hover:grayscale-0"
            >
              <component :is="partner.icon" class="w-8 h-8" />
              <span class="font-heading font-bold text-xl">{{ partner.name }}</span>
            </div>
          </div>
          <div class="flex items-center gap-16 md:gap-24 shrink-0">
            <div 
              v-for="partner in partners" 
              :key="`b-${partner.id}`"
              class="flex items-center gap-3 text-text-muted hover:text-primary transition-colors duration-300 grayscale hover:grayscale-0"
            >
              <component :is="partner.icon" class="w-8 h-8" />
              <span class="font-heading font-bold text-xl">{{ partner.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(calc(-50% - 1.5rem)); /* Adjust based on gap */ }
}
/* Handle RTL */
html[dir="rtl"] .animate-\\[shimmer_20s_linear_infinite\\] {
  animation: scroll-rtl 30s linear infinite !important;
}
@keyframes scroll-rtl {
  0% { transform: translateX(0); }
  100% { transform: translateX(calc(50% + 1.5rem)); }
}
</style>
