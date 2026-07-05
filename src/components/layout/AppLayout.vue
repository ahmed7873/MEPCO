<script setup lang="ts">
import AppNavbar from './AppNavbar.vue'
import AppFooter from './AppFooter.vue'
import ScrollToTop from '../ui/ScrollToTop.vue'
import FloatingWhatsApp from '../ui/FloatingWhatsApp.vue'
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <AppNavbar />

    <main class="flex-grow flex flex-col">
      <slot></slot>
    </main>

    <AppFooter />
    <ScrollToTop />
    <FloatingWhatsApp />
  </div>
</template>
