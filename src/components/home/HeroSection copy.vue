<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { ArrowDown, ArrowRight, Phone } from 'lucide-vue-next'
import { useLanguageStore } from '@/stores/language'
import gsap from 'gsap'
import FluidCursor from '@/components/ui/fluid-cursor/FluidCursor.vue'

const languageStore = useLanguageStore()
const heroRef = ref(null)
const enabled = ref(false)
const initialPointer = ref(null) // { x, y } in viewport coords, for the first splat

function isInsideHero(clientX, clientY) {
  if (!heroRef.value) return false
  const rect = heroRef.value.getBoundingClientRect()
  return (
    clientX >= rect.left &&
    clientX <= rect.right &&
    clientY >= rect.top &&
    clientY <= rect.bottom
  )
}

// Detect the case where the mouse is already inside the hero on page load
function checkInitialMousePosition(e) {
  if (isInsideHero(e.clientX, e.clientY)) {
    initialPointer.value = { x: e.clientX, y: e.clientY }
    enabled.value = true
  }
}

function onHeroPointerEnter(e) {
  initialPointer.value = { x: e.clientX, y: e.clientY }
  enabled.value = true
}

onMounted(() => {
  // Animate hero content on load
  const tl = gsap.timeline()

  tl.fromTo('.hero-text-reveal',
    { y: 100, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power4.out', delay: 0.5 }
  ).fromTo('.hero-button-reveal',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
    "-=0.5"
  )

  // Mouse move effect for background
  window.addEventListener('mousemove', (e) => {
    if (!heroRef.value) return
    const { clientX, clientY } = e
    const x = (clientX / window.innerWidth - 0.5) * 20
    const y = (clientY / window.innerHeight - 0.5) * 20

    gsap.to('.hero-bg-layer', {
      x, y,
      duration: 2,
      ease: 'sine.out'
    })
  })

  // One-time check: is the cursor already over the hero when the page loads?
  window.addEventListener('mousemove', checkInitialMousePosition, { once: true })
})

onUnmounted(() => {
  window.removeEventListener('mousemove', checkInitialMousePosition)
})

const scrollToNext = () => {
  window.scrollTo({
    top: window.innerHeight,
    behavior: 'smooth'
  })
}
</script>

<template>
  <section ref="heroRef" class="relative min-h-[100vh] flex items-center justify-center pt-20 overflow-hidden bg-bg"
    @pointerenter="onHeroPointerEnter" @pointerleave="enabled = false">

    <!-- Animated Paint Wave Background -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <div class="hero-bg-layer absolute top-0 left-0 w-[150%] h-[150%] -translate-x-1/4 -translate-y-1/4">
        <div
          class="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-primary/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-[spin-slow_20s_infinite]">
        </div>
        <div
          class="absolute top-1/3 right-1/4 w-[35vw] h-[35vw] bg-secondary/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[80px] animate-[spin-slow_15s_infinite_reverse]">
        </div>
        <div
          class="absolute bottom-1/4 left-1/3 w-[45vw] h-[45vw] bg-accent/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[120px] animate-[spin-slow_25s_infinite]">
        </div>
      </div>
      <div class="absolute inset-0 bg-bg/40 backdrop-blur-[2px]"></div>
    </div>

    <div class="container relative z-10 text-center px-4">
      <div class="max-w-4xl mx-auto flex flex-col items-center">
        <h1
          class="font-heading font-black text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[1.1] mb-6 overflow-hidden">
          <div class="hero-text-reveal text-text">{{ $t('hero.title') }}</div>
          <div class="hero-text-reveal gradient-text inline-block mt-2">{{ $t('hero.titleHighlight') }}</div>
        </h1>

        <p class="hero-text-reveal text-lg md:text-xl text-text-muted max-w-2xl mb-10 leading-relaxed">
          {{ $t('hero.subtitle') }}
        </p>

        <div class="flex flex-col sm:flex-row items-center gap-4">
          <router-link to="/products" class="hero-button-reveal btn btn-primary btn-lg w-full sm:w-auto group">
            {{ $t('hero.explore') }}
            <ArrowRight class="w-5 h-5 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
          </router-link>

          <router-link to="/contact" class="hero-button-reveal btn btn-secondary btn-lg w-full sm:w-auto group glass">
            <Phone class="w-5 h-5 text-primary" />
            {{ $t('hero.contactUs') }}
          </router-link>
        </div>
      </div>
    </div>

    <button @click="scrollToNext"
      class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity z-10 hero-text-reveal cursor-pointer">
      <span class="text-xs uppercase tracking-widest text-text font-medium">{{ $t('hero.scrollDown') }}</span>
      <div class="w-6 h-10 border-2 border-text rounded-full flex justify-center pt-2">
        <div class="w-1.5 h-1.5 bg-text rounded-full animate-[slide-down_1.5s_infinite]"></div>
      </div>
    </button>
    <Transition name="fluid-fade">
      <FluidCursor v-if="enabled" :container="heroRef" :initial-pointer="initialPointer" class="absolute inset-0 z-0" />
    </Transition>
  </section>
</template>

<style scoped>
.fluid-fade-enter-active,
.fluid-fade-leave-active {
  transition: opacity 0.6s ease;
}

.fluid-fade-enter-from,
.fluid-fade-leave-to {
  opacity: 0;
}
</style>