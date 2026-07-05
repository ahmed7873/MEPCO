<script setup lang="ts">
import { Facebook, Twitter, Instagram, Linkedin, PaintBucket, Send } from 'lucide-vue-next'
</script>

<template>
  <footer class="bg-surface pt-20 pb-10 border-t border-border mt-auto relative overflow-hidden">
    <!-- Decorative background elements -->
    <div
      class="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none">
    </div>
    <div
      class="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none">
    </div>

    <div class="container relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <!-- Brand -->
        <div class="flex flex-col gap-6">
          <router-link to="/" class="flex items-center gap-2">
            <div
              class="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center text-white font-bold text-xl">
              C
            </div>
            <span class="font-heading font-bold text-2xl tracking-tight text-text">
              MEP<span class="text-primary">CO</span>
            </span>
          </router-link>
          <p class="text-text-muted">
            {{ $t('footer.description') }}
          </p>
          <div class="flex items-center gap-4">
            <a href="#"
              class="w-10 h-10 rounded-full bg-white dark:bg-card border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-all duration-300 shadow-sm hover:-translate-y-1"
              aria-label="Facebook">
              <Facebook class="w-5 h-5" />
            </a>
            <a href="#"
              class="w-10 h-10 rounded-full bg-white dark:bg-card border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-all duration-300 shadow-sm hover:-translate-y-1"
              aria-label="Twitter">
              <Twitter class="w-5 h-5" />
            </a>
            <a href="#"
              class="w-10 h-10 rounded-full bg-white dark:bg-card border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-all duration-300 shadow-sm hover:-translate-y-1"
              aria-label="Instagram">
              <Instagram class="w-5 h-5" />
            </a>
            <a href="#"
              class="w-10 h-10 rounded-full bg-white dark:bg-card border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-all duration-300 shadow-sm hover:-translate-y-1"
              aria-label="LinkedIn">
              <Linkedin class="w-5 h-5" />
            </a>
          </div>
        </div>

        <!-- Links -->
        <div class="flex flex-col gap-6">
          <h3 class="font-heading font-semibold text-xl">{{ $t('footer.quickLinks') }}</h3>
          <ul class="flex flex-col gap-3">
            <li><router-link to="/about"
                class="text-text-muted hover:text-primary transition-MEPCOs flex items-center gap-2 before:content-[''] before:w-1 before:h-1 before:rounded-full before:bg-primary before:opacity-0 hover:before:opacity-100 before:transition-opacity">{{
                  $t('nav.about') }}</router-link></li>
            <li><router-link to="/products"
                class="text-text-muted hover:text-primary transition-MEPCOs flex items-center gap-2 before:content-[''] before:w-1 before:h-1 before:rounded-full before:bg-primary before:opacity-0 hover:before:opacity-100 before:transition-opacity">{{
                  $t('nav.products') }}</router-link></li>
            <li><router-link to="/services"
                class="text-text-muted hover:text-primary transition-MEPCOs flex items-center gap-2 before:content-[''] before:w-1 before:h-1 before:rounded-full before:bg-primary before:opacity-0 hover:before:opacity-100 before:transition-opacity">{{
                  $t('nav.services') }}</router-link></li>
            <li><router-link to="/contact"
                class="text-text-muted hover:text-primary transition-MEPCOs flex items-center gap-2 before:content-[''] before:w-1 before:h-1 before:rounded-full before:bg-primary before:opacity-0 hover:before:opacity-100 before:transition-opacity">{{
                  $t('nav.contact') }}</router-link></li>
          </ul>
        </div>

        <!-- Contact -->
        <div class="flex flex-col gap-6">
          <h3 class="font-heading font-semibold text-xl">{{ $t('footer.contactInfo') }}</h3>
          <ul class="flex flex-col gap-4 text-text-muted">
            <li class="flex items-start gap-3">
              <div class="mt-1 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                  stroke="currentMEPCO" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <span>{{ $t('footer.address') }}</span>
            </li>
            <li class="flex items-center gap-3">
              <div class="text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                  stroke="currentMEPCO" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z">
                  </path>
                </svg>
              </div>
              <a href="tel:+966549661244" class="hover:text-primary transition-MEPCOs"><span dir="ltr">+966 54 966 1244</span></a>
            </li>
            <li class="flex items-center gap-3">
              <div class="text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                  stroke="currentMEPCO" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
              </div>
              <a href="mailto:info@mepaints.com" class="hover:text-primary transition-MEPCOs">{{ $t('footer.email')
              }}</a>
            </li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div class="flex flex-col gap-6">
          <h3 class="font-heading font-semibold text-xl">{{ $t('footer.newsletter') }}</h3>
          <p class="text-text-muted text-sm">{{ $t('footer.newsletterDesc') }}</p>
          <form @submit.prevent class="relative mt-2 flex">
            <input type="email" :placeholder="$t('footer.emailPlaceholder')"
              class="w-full bg-white dark:bg-card border border-border rounded-lg py-3 px-4 outline-none focus:border-primary transition-MEPCOs text-sm"
              required>
            <button type="submit"
              class="absolute rtl:left-1.5 ltr:right-1.5 top-1.5 bottom-1.5 bg-primary text-white rounded-md px-3 flex items-center justify-center hover:bg-primary-dark transition-MEPCOs"
              :aria-label="$t('footer.subscribe')">
              <Send class="w-4 h-4 rtl:rotate-180" />
            </button>
          </form>
        </div>
      </div>

      <div
        class="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-muted">
        <p>&copy; {{ new Date().getFullYear() }} MEPCO. {{ $t('footer.rights') }}</p>
        <div class="flex items-center gap-6">
          <a href="#" class="hover:text-primary transition-MEPCOs">{{ $t('footer.privacy') }}</a>
          <a href="#" class="hover:text-primary transition-MEPCOs">{{ $t('footer.terms') }}</a>
        </div>
      </div>
    </div>
  </footer>
</template>
