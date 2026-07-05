<script setup lang="ts">
import { onMounted } from 'vue'
import { useAnimations } from '@/composables/useAnimations'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import ContactForm from '@/components/ui/ContactForm.vue'
import FaqAccordion from '@/components/ui/FaqAccordion.vue'
import { MapPin, Phone, Mail, Clock } from 'lucide-vue-next'

onMounted(() => {
  useAnimations()
})
</script>

<template>
  <div class="contact-page min-h-screen bg-bg">
    <!-- Hero -->
    <section class="pt-32 pb-20 bg-surface border-b border-border relative overflow-hidden">
      <div class="container relative z-10  text-center max-w-3xl">
        <Breadcrumb :items="[{ label: $t('nav.contact') }]" class="mb-6 justify-center" />
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-black font-heading mb-6">
          {{ $t('contact.title') }} <span class="gradient-text">{{ $t('contact.titleHighlight') }}</span>
        </h1>
        <p class="text-text-muted text-lg">{{ $t('contact.subtitle') }}</p>
      </div>
    </section>

    <!-- Main Content -->
    <section class="section">
      <div class="container">
        <div class="flex flex-col lg:flex-row gap-12 lg:gap-20">

          <!-- Contact Info -->
          <div class="w-full lg:w-1/3 flex flex-col gap-10 ">
            <!-- Info Cards -->
            <div>
              <h2 class="text-2xl font-bold font-heading mb-6">{{ $t('contact.info') }}</h2>
              <div class="flex flex-col gap-6">
                <div class="flex items-start gap-4">
                  <div
                    class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <MapPin class="w-6 h-6" />
                  </div>
                  <div>
                    <h3 class="font-bold mb-1">{{ $t('contact.location') }}</h3>
                    <p class="text-text-muted">{{ $t('footer.address') }}</p>
                  </div>
                </div>

                <div class="flex items-start gap-4">
                  <div
                    class="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <Phone class="w-6 h-6" />
                  </div>
                  <div>
                    <h3 class="font-bold mb-1">Phone</h3>
                    <p class="text-text-muted" dir="ltr">{{ $t('footer.phone') }}</p>
                  </div>
                </div>

                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <Mail class="w-6 h-6" />
                  </div>
                  <div>
                    <h3 class="font-bold mb-1">Email</h3>
                    <p class="text-text-muted">{{ $t('footer.email') }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Hours -->
            <div class="card p-6 bg-surface border-none shadow-none">
              <div class="flex items-center gap-3 mb-4">
                <Clock class="w-6 h-6 text-primary" />
                <h3 class="font-bold text-lg">{{ $t('contact.hours') }}</h3>
              </div>
              <ul class="flex flex-col gap-3 text-text-muted text-sm">
                <li class="flex justify-between border-b border-border pb-2">
                  <span>Monday - Friday</span>
                  <span class="font-medium text-text">8:00 AM - 6:00 PM</span>
                </li>
                <li class="flex justify-between border-b border-border pb-2">
                  <span>Saturday</span>
                  <span class="font-medium text-text">9:00 AM - 4:00 PM</span>
                </li>
                <li class="flex justify-between text-danger">
                  <span>Sunday</span>
                  <span class="font-medium">Closed</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="w-full lg:w-2/3 ">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>

    <!-- Map Placeholder -->
    <section class="h-[400px] w-full bg-surface border-t border-border relative overflow-hidden ">
      <div
        class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCI+CjxwYXRoIGQ9Ik0wIDBoODB2ODBIMHptMjAgMjBoNDB2NDBIMjB6IiBmaWxsPSIjY2JkNWUxIiBmaWxsLW9wYWNpdHk9IjAuNCIvPgo8L3N2Zz4=')] bg-repeat opacity-20">
      </div>
      <div class="absolute inset-0 flex items-center justify-center">
        <div class="card p-6 text-center max-w-sm mx-4 bg-white/90 dark:bg-card/90 backdrop-blur-md">
          <MapPin class="w-10 h-10 text-primary mx-auto mb-3" />
          <h3 class="font-bold text-lg mb-1">MEPCO</h3>
          <p class="text-text-muted text-sm mb-4">{{ $t('footer.address') }}</p>
          <a href="https://maps.app.goo.gl/yecC2c62pNc9nkQM9?g_st=awb" target="_blank" rel="noopener noreferrer"
            class="text-primary hover:underline text-sm font-medium">Get Directions &rarr;</a>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section bg-bg">
      <div class="container ">
        <div class="max-w-3xl mx-auto">
          <div class="text-center mb-12">
            <h2 class="section-title">{{ $t('contact.faq') }}</h2>
          </div>
          <FaqAccordion />
        </div>
      </div>
    </section>
  </div>
</template>
