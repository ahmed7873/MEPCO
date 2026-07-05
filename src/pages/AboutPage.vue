<script setup lang="ts">
import { onMounted } from 'vue'
import { useAnimations } from '@/composables/useAnimations'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import { Target, Eye, Heart, Award } from 'lucide-vue-next'

const team = [
  { id: 1, name: 'David Wilson', role: 'Founder & CEO', image: 'https://ui-avatars.com/api/?name=David+Wilson&background=2563EB&color=fff&size=200' },
  { id: 2, name: 'Elena Rodriguez', role: 'Head of Color Design', image: 'https://ui-avatars.com/api/?name=Elena+Rodriguez&background=10B981&color=fff&size=200' },
  { id: 3, name: 'James Carter', role: 'Lead Chemist', image: 'https://ui-avatars.com/api/?name=James+Carter&background=F59E0B&color=fff&size=200' },
  { id: 4, name: 'Sarah Miller', role: 'Customer Success Manager', image: 'https://ui-avatars.com/api/?name=Sarah+Miller&background=7C3AED&color=fff&size=200' }
]

const values = [
  { id: 'quality', icon: Award, color: 'text-primary', bg: 'bg-primary/10' },
  { id: 'innovation', icon: Target, color: 'text-secondary', bg: 'bg-secondary/10' },
  { id: 'sustainability', icon: Eye, color: 'text-success', bg: 'bg-success/10' },
  { id: 'integrity', icon: Heart, color: 'text-warning', bg: 'bg-warning/10' },
]

onMounted(() => {
  useAnimations()
})
</script>

<template>
  <div class="about-page min-h-screen bg-bg">
    <!-- Hero -->
    <section class="pt-32 pb-20 bg-surface border-b border-border relative overflow-hidden">
      <!-- Decorative backgrounds -->
      <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gradient-to-tr from-secondary/10 to-transparent rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div class="container relative z-10  text-center max-w-4xl">
        <Breadcrumb :items="[{ label: $t('nav.about') }]" class="mb-6 justify-center" />
        <h1 class="text-4xl md:text-5xl lg:text-7xl font-black font-heading mb-8 leading-tight">
          {{ $t('about.storyTitle') }} <span class="gradient-text">{{ $t('about.storyHighlight') }}</span>
        </h1>
        <p class="text-xl text-text-muted leading-relaxed mb-6">{{ $t('about.storyText') }}</p>
        <p class="text-lg text-text-muted/80 leading-relaxed max-w-3xl mx-auto">{{ $t('about.storyText2') }}</p>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="section">
      <div class="container stagger-container">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          <div class="card p-10 lg:p-12 stagger-item relative overflow-hidden group">
            <div class="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
            <h2 class="text-3xl font-bold font-heading mb-6 relative z-10">{{ $t('about.mission') }}</h2>
            <p class="text-lg text-text-muted leading-relaxed relative z-10">{{ $t('about.missionText') }}</p>
          </div>
          <div class="card p-10 lg:p-12 stagger-item relative overflow-hidden group">
            <div class="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
            <h2 class="text-3xl font-bold font-heading mb-6 relative z-10">{{ $t('about.vision') }}</h2>
            <p class="text-lg text-text-muted leading-relaxed relative z-10">{{ $t('about.visionText') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values -->
    <section class="section bg-surface">
      <div class="container stagger-container">
        <div class="text-center mb-16 max-w-2xl mx-auto stagger-item">
          <h2 class="section-title">{{ $t('about.values') }}</h2>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="value in values" :key="value.id" class="card p-8 stagger-item text-center hover:-translate-y-2 transition-transform duration-300">
            <div :class="`w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-6 ${value.bg} ${value.color}`">
              <component :is="value.icon" class="w-8 h-8" />
            </div>
            <h3 class="text-xl font-bold font-heading mb-3">{{ $t(`about.${value.id}`) }}</h3>
            <p class="text-text-muted text-sm">{{ $t(`about.${value.id}Desc`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team -->
    <!-- <section class="section">
      <div class="container stagger-container">
        <div class="text-center mb-16 max-w-2xl mx-auto stagger-item">
          <h2 class="section-title">
            {{ $t('about.team') }} <span class="gradient-text">{{ $t('about.teamHighlight') }}</span>
          </h2>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="member in team" :key="member.id" class="stagger-item group">
            <div class="relative rounded-2xl overflow-hidden mb-6 aspect-[4/5]">
              <img :src="member.image" :alt="member.name" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110" />
              Overlay
              <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div class="flex gap-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-white">
                  <a href="#" class="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-primary transition-colors"><span class="sr-only">LinkedIn</span>in</a>
                  <a href="#" class="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-primary transition-colors"><span class="sr-only">Twitter</span>tw</a>
                </div>
              </div>
            </div>
            <div class="text-center">
              <h3 class="text-xl font-bold font-heading mb-1">{{ member.name }}</h3>
              <p class="text-primary font-medium text-sm">{{ member.role }}</p>
            </div>
          </div>
        </div>
      </div>
    </section> -->
  </div>
</template>
