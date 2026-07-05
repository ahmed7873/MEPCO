<script setup lang="ts">
import { ref } from 'vue'
import { Send, CheckCircle2, AlertCircle } from 'lucide-vue-next'

const form = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const status = ref<'idle' | 'submitting' | 'success' | 'error'>('idle')

const submitForm = () => {
  status.value = 'submitting'
  
  // Simulate API call
  setTimeout(() => {
    status.value = 'success'
    
    // Reset form
    form.value = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    }
    
    // Reset status after a few seconds
    setTimeout(() => {
      status.value = 'idle'
    }, 5000)
  }, 1500)
}
</script>

<template>
  <div class="contact-form-container card p-8 md:p-10 bg-white dark:bg-card">
    <div v-if="status === 'success'" class="bg-success/10 border border-success/20 text-success p-6 rounded-xl flex flex-col items-center justify-center text-center gap-4 animate-[scale-in_0.5s_ease-out]">
      <div class="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center">
        <CheckCircle2 class="w-8 h-8" />
      </div>
      <h3 class="text-xl font-bold font-heading">Thank You!</h3>
      <p>{{ $t('contact.success') }}</p>
      <button @click="status = 'idle'" class="btn btn-sm btn-secondary mt-2">Send Another Message</button>
    </div>
    
    <form v-else @submit.prevent="submitForm" class="flex flex-col gap-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Name -->
        <div class="flex flex-col gap-2">
          <label for="name" class="text-sm font-medium text-text-muted">{{ $t('contact.name') }} <span class="text-danger">*</span></label>
          <input 
            type="text" 
            id="name" 
            v-model="form.name" 
            required
            class="bg-surface border border-border rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-text"
          >
        </div>
        
        <!-- Email -->
        <div class="flex flex-col gap-2">
          <label for="email" class="text-sm font-medium text-text-muted">{{ $t('contact.email') }} <span class="text-danger">*</span></label>
          <input 
            type="email" 
            id="email" 
            v-model="form.email" 
            required
            class="bg-surface border border-border rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-text"
          >
        </div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Phone -->
        <div class="flex flex-col gap-2">
          <label for="phone" class="text-sm font-medium text-text-muted">{{ $t('contact.phone') }}</label>
          <input 
            type="tel" 
            id="phone" 
            v-model="form.phone" 
            class="bg-surface border border-border rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-text"
          >
        </div>
        
        <!-- Subject -->
        <div class="flex flex-col gap-2">
          <label for="subject" class="text-sm font-medium text-text-muted">{{ $t('contact.subject') }} <span class="text-danger">*</span></label>
          <select 
            id="subject" 
            v-model="form.subject"
            required
            class="bg-surface border border-border rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-text appearance-none"
          >
            <option value="" disabled selected>Select a subject</option>
            <option value="general">General Inquiry</option>
            <option value="quote">Request a Quote</option>
            <option value="support">Product Support</option>
            <option value="feedback">Feedback</option>
          </select>
        </div>
      </div>
      
      <!-- Message -->
      <div class="flex flex-col gap-2">
        <label for="message" class="text-sm font-medium text-text-muted">{{ $t('contact.message') }} <span class="text-danger">*</span></label>
        <textarea 
          id="message" 
          v-model="form.message" 
          required
          rows="5"
          class="bg-surface border border-border rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-text resize-y"
        ></textarea>
      </div>
      
      <!-- Error Message -->
      <div v-if="status === 'error'" class="text-danger text-sm flex items-center gap-2 bg-danger/10 p-3 rounded-lg border border-danger/20">
        <AlertCircle class="w-4 h-4" />
        Something went wrong. Please try again later.
      </div>
      
      <!-- Submit Button -->
      <button 
        type="submit" 
        class="btn btn-primary btn-lg w-full md:w-auto md:self-start group relative overflow-hidden mt-2"
        :disabled="status === 'submitting'"
      >
        <span class="flex items-center gap-2 relative z-10">
          <Send v-if="status !== 'submitting'" class="w-5 h-5 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
          <svg v-else class="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          {{ status === 'submitting' ? $t('contact.sending') : $t('contact.send') }}
        </span>
      </button>
    </form>
  </div>
</template>
