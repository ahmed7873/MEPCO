<script setup lang="ts">
import { onMounted } from 'vue'
import { useAnimations } from '@/composables/useAnimations'
import HeroSection from '@/components/home/HeroSection.vue'
import WhyChooseUs from '@/components/home/WhyChooseUs.vue'
import FeaturedProducts from '@/components/home/FeaturedProducts.vue'
import ColorGallery from '@/components/home/ColorGallery.vue'
import ServicesPreview from '@/components/home/ServicesPreview.vue'
import ColorPalette from '@/components/home/ColorPalette.vue'
import AnimatedCounters from '@/components/home/AnimatedCounters.vue'
import BeforeAfterSlider from '@/components/home/BeforeAfterSlider.vue'
import TestimonialsSection from '@/components/home/TestimonialsSection.vue'
import BrandPartners from '@/components/home/BrandPartners.vue'
import CtaSection from '@/components/home/CtaSection.vue'

onMounted(() => {
  useAnimations()
})
</script>

<template>
  <div class="home-page overflow-hidden">
    <HeroSection />
    <WhyChooseUs />
    <FeaturedProducts />
    <ColorGallery />
    <ServicesPreview />
    <ColorPalette />
    <BeforeAfterSlider />
    <AnimatedCounters />
    <!-- <TestimonialsSection /> -->
    <BrandPartners />
    <CtaSection />
  </div>
</template>
