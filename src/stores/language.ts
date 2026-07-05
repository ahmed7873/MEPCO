import { defineStore } from 'pinia'
import { ref } from 'vue'
import i18n from '@/i18n'

export const useLanguageStore = defineStore('language', () => {
  const locale = ref<'en' | 'ar'>('en')
  const dir = ref<'ltr' | 'rtl'>('ltr')

  function init() {
    const saved = localStorage.getItem('locale') as 'en' | 'ar' | null
    if (saved) {
      setLocale(saved)
    }
  }

  function setLocale(lang: 'en' | 'ar') {
    locale.value = lang
    dir.value = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.setAttribute('lang', lang)
    document.documentElement.setAttribute('dir', dir.value)
    localStorage.setItem('locale', lang)
    
    // Sync with Vue I18n
    if (i18n.global && (i18n.global.locale as any).value !== undefined) {
      (i18n.global.locale as any).value = lang
    } else {
      // Fallback for legacy mode or string format
      (i18n.global.locale as any) = lang
    }
  }

  function toggle() {
    setLocale(locale.value === 'en' ? 'ar' : 'en')
  }

  return { locale, dir, init, setLocale, toggle }
})
