import { createI18n } from 'vue-i18n'
import en from './en'
import ar from './ar'

const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('locale') || 'en',
  fallbackLocale: 'en',
  globalInjection: true,
  messages: { en, ar }
})

export default i18n
