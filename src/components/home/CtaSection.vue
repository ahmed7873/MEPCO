<script setup lang="ts">
import { PhoneCall, ArrowRight } from 'lucide-vue-next'
</script>

<template>
  <section class="section relative overflow-hidden">
    <!-- Gradient Background -->
    <div class="absolute inset-0 bg-gradient-hero"></div>
    
    <!-- Decorative patterns -->
    <div class="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTIwIDIwYy0xMS4wNDYgMC0yMC04Ljk1NC0yMC0yMHM4Ljk1NC0yMCAyMC0yMCAyMCA4Ljk1NCAyMCAyMC04Ljk1NCAyMC0yMCAyMHptMCAwYy0xMS4wNDYgMC0yMCA4Ljk1NC0yMCAyMHM4Ljk1NCAyMCAyMCAyMCAyMC04Ljk1NCAyMC0yMC04Ljk1NC0yMC0yMC0yMHoiIGZpbGw9IiNmZmYiLz4KPC9zdmc+')] bg-repeat"></div>
    
    <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 w-[400px] h-[400px] bg-black/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

    <div class="container relative z-10 text-center stagger-container">
      <div class="max-w-3xl mx-auto stagger-item">
        <h2 class="text-4xl md:text-5xl lg:text-6xl font-black font-heading text-white mb-6 leading-tight">
          {{ $t('cta.title') }} <span class="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">{{ $t('cta.titleHighlight') }}</span>
        </h2>
        
        <p class="text-lg md:text-xl text-white/90 mb-10 leading-relaxed">
          {{ $t('cta.subtitle') }}
        </p>
        
        <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
          <router-link to="/contact" class="btn bg-white text-primary hover:bg-surface hover:-translate-y-1 shadow-xl hover:shadow-2xl btn-lg w-full sm:w-auto group">
            {{ $t('cta.button') }}
            <ArrowRight class="w-5 h-5 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
          </router-link>
          
          <div class="flex items-center gap-3 text-white">
            <span class="opacity-80">{{ $t('cta.call') }}</span>
            <a href="tel:+966549661244" class="flex items-center gap-2 font-bold text-lg hover:text-yellow-300 transition-colors">
              <PhoneCall class="w-5 h-5" />
              <span dir="ltr">+966 54 966 1244</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
