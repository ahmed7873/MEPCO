<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, X } from 'lucide-vue-next'
import ThemeSwitcher from '../ui/ThemeSwitcher.vue'
import LanguageSwitcher from '../ui/LanguageSwitcher.vue'
import mepcoLogo from '@/assets/MEPCO logo/MEPCO logo.jpg'
import middleEastLogo from '@/assets/MEPCO logo/MIDDLE EAST Logo.jpg'

const route = useRoute()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  if (isMobileMenuOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

// Close mobile menu on route change
watch(() => route.path, () => {
  isMobileMenuOpen.value = false
  document.body.style.overflow = ''
})

const checkScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', checkScroll)
  checkScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', checkScroll)
})
</script>

<template>
  <header style="z-index: 100;" class="fixed top-0 left-0 right-0 z-sticky transition-all duration-300" :class="[
    isScrolled
      ? 'py-3 glass shadow-sm'
      : 'py-5 bg-transparent'
  ]">
    <div class="container flex items-center justify-between">
      <!-- Logo -->
      <router-link to="/" class="flex items-center gap-3 z-[201] group" style="width: 115px;">
        <img
          :src="mepcoLogo"
          alt="MEPCO"
          class="h-8 md:h-10 w-auto rounded-md shadow-sm group-hover:scale-105 transition-transform duration-300"
        />
      </router-link>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-8">
        <router-link v-for="item in ['home', 'products', 'services', 'about', 'contact']" :key="item"
          :to="item === 'home' ? '/' : `/${item}`"
          class="nav-link relative font-medium text-sm transition-colors duration-300 hover:text-primary capitalize"
          :class="[
            route.path === (item === 'home' ? '/' : `/${item}`)
              ? 'text-primary active-link'
              : 'text-text-muted'
          ]">
          {{ $t(`nav.${item}`) }}
          <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 rounded-full"></span>
        </router-link>
      </nav>
      
     

      <!-- Desktop Actions -->
      <div class="hidden md:flex items-center gap-4">
        <LanguageSwitcher />
        <ThemeSwitcher />
        <router-link to="/" class="flex items-center gap-3 z-[201] group" style="width: 115px;">
        <img
          :src="middleEastLogo"
          alt="Middle East Paints"
          class="h-8 md:h-10 w-auto rounded-md shadow-sm group-hover:scale-105 transition-transform duration-300"
        />
      </router-link>
      </div>

      <!-- Mobile Menu Toggle -->
      <button @click="toggleMobileMenu" class="md:hidden z-[201] p-2 text-text" aria-label="Toggle Menu">
        <Menu v-if="!isMobileMenuOpen" class="w-6 h-6" />
        <X v-else class="w-6 h-6" />
      </button>
    </div>

    <!-- Mobile Menu Overlay -->
    <Transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
      <div v-if="isMobileMenuOpen"
        style="min-height: 80vh;" class="fixed inset-0 z-[200] bg-bg flex flex-col pt-24 px-6 pb-6 md:hidden overflow-y-auto">
        <nav class="flex flex-col gap-6 text-xl font-heading font-medium">
          <router-link v-for="item in ['home', 'products', 'services', 'about', 'contact']" :key="item"
            :to="item === 'home' ? '/' : `/${item}`" class="pb-4 border-b border-border/50 capitalize"
            :class="route.path === (item === 'home' ? '/' : `/${item}`) ? 'text-primary' : 'text-text'">
            {{ $t(`nav.${item}`) }}
          </router-link>
        </nav>

        <div class="mt-auto pt-8 flex flex-col gap-6">
          <div class="flex items-center justify-between">
            <span class="text-text-muted">Settings</span>
            <div class="flex items-center gap-4">
              <LanguageSwitcher />
              <ThemeSwitcher />
            </div>
          </div>
          <router-link to="/contact" class="btn btn-primary w-full justify-center">
            {{ $t('nav.getQuote') }}
          </router-link>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.nav-link:hover span,
.active-link span {
  width: 100%;
}
</style>
