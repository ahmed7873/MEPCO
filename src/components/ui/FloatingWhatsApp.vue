<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isVisible = ref(false)

const checkScroll = () => {
  isVisible.value = window.scrollY > 200
}

onMounted(() => {
  window.addEventListener('scroll', checkScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', checkScroll)
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-500 ease-out"
    enter-from-class="transform translate-y-20 opacity-0"
    enter-to-class="transform translate-y-0 opacity-100"
    leave-active-class="transition duration-300 ease-in"
    leave-from-class="transform translate-y-0 opacity-100"
    leave-to-class="transform translate-y-20 opacity-0"
  >
    <a
      v-if="isVisible"
      href="https://wa.me/15551234567"
      target="_blank"
      rel="noopener noreferrer"
      class="fixed bottom-20 rtl:left-6 ltr:right-6 z-[200] flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 transition-transform duration-300"
      aria-label="Chat on WhatsApp"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="w-8 h-8"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.892-4.444 9.893-9.892.001-5.447-4.444-9.893-9.893-9.893-5.448 0-9.892 4.444-9.892 9.892 0 1.99.547 3.824 1.592 5.542l.142.233-1.033 3.773 3.87-1.016.236.141zm12.025-5.361c-.534-.268-3.159-1.558-3.649-1.737-.489-.178-.846-.268-1.203.268-.356.534-1.378 1.737-1.69 2.094-.311.356-.622.401-1.156.133-.534-.268-2.257-.833-4.3-2.66-.575-.515-.963-1.15-1.275-1.684-.312-.534-.033-.822.234-1.089.242-.241.534-.622.8-.934.267-.311.356-.534.534-.889.178-.356.089-.667-.044-.934-.133-.267-1.203-2.905-1.648-3.978-.431-1.037-.872-.897-1.203-.914-.312-.016-.667-.016-1.023-.016-.356 0-.934.133-1.423.667-.489.534-1.868 1.822-1.868 4.445 0 2.622 1.913 5.155 2.18 5.511.267.356 3.755 5.733 9.096 8.033 1.27.545 2.261.872 3.036 1.116 1.277.402 2.441.345 3.363.208 1.032-.153 3.159-1.29 3.604-2.537.445-1.247.445-2.315.312-2.537-.133-.222-.489-.356-1.023-.622z"
        />
      </svg>
      <span class="absolute -top-1 -right-1 flex h-4 w-4">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
      </span>
    </a>
  </Transition>
</template>
