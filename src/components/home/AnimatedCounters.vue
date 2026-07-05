<script setup lang="ts">
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const counters = [
  { id: 'projects', value: 15420, suffix: '+', prefix: '' },
  { id: 'colors', value: 2000, suffix: '+', prefix: '' },
  { id: 'clients', value: 98, suffix: '%', prefix: '' },
  { id: 'years', value: 15, suffix: '+', prefix: '' },
]

const counterRefs = ref<HTMLElement[]>([])

onMounted(() => {
  const container = document.querySelector('.counters-section')
  
  if (container) {
    gsap.fromTo(counterRefs.value, 
      { innerHTML: 0 },
      {
        innerHTML: (i: number) => counters[i].value,
        duration: 2.5,
        ease: "power3.out",
        snap: { innerHTML: 1 },
        stagger: 0.2,
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          once: true,
        },
        onUpdate: function() {
          const target = this.targets()[0] as HTMLElement
          const index = counterRefs.value.indexOf(target)
          const data = counters[index]
          // Format number with commas
          const val = Math.round(Number(target.innerHTML))
          target.innerHTML = `${data.prefix}${val.toLocaleString()}${data.suffix}`
        }
      }
    )
  }
})
</script>

<template>
  <section class="counters-section section bg-primary relative overflow-hidden text-white">
    <!-- Abstract background pattern -->
    <div class="absolute inset-0 opacity-10">
      <svg class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="2" fill="currentColor"></circle>
          </pattern>
        </defs>
        <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern)"></rect>
      </svg>
    </div>
    
    <!-- Paint drip effect on top -->
    <div class="absolute top-0 left-0 w-full h-8 bg-bg" style="clip-path: polygon(0 0, 100% 0, 100% 0, 95% 100%, 90% 0, 85% 100%, 80% 0, 75% 100%, 70% 0, 65% 100%, 60% 0, 55% 100%, 50% 0, 45% 100%, 40% 0, 35% 100%, 30% 0, 25% 100%, 20% 0, 15% 100%, 10% 0, 5% 100%, 0 0);"></div>

    <div class="container relative z-10 stagger-container">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
        <div v-for="(counter, index) in counters" :key="counter.id" class="stagger-item flex flex-col items-center justify-center">
          <div class="text-4xl md:text-5xl lg:text-6xl font-black font-heading tracking-tight mb-2 flex items-center justify-center">
            <span :ref="el => { if (el) counterRefs[index] = el as HTMLElement }">0</span>
          </div>
          <p class="text-white/80 font-medium text-sm md:text-base uppercase tracking-wider">
            {{ $t(`counters.${counter.id}`) }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
