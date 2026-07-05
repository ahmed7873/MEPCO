<script setup lang="ts">
import { ref } from 'vue'
import { Plus, Minus } from 'lucide-vue-next'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()

const faqs = [
  {
    id: 1,
    question: 'How do I choose the right paint finish?',
    questionAr: 'كيف أختار لمسة الدهان المناسبة؟',
    answer: 'The right finish depends on the room\'s purpose and traffic. Flat/matte hides imperfections but is hard to clean. Eggshell/satin is great for living areas. Semi-gloss/gloss is ideal for kitchens, bathrooms, and trim as it\'s highly durable and washable.',
    answerAr: 'تعتمد اللمسة المناسبة على الغرض من الغرفة وحركة المرور. يخفي المطفي العيوب ولكنه صعب التنظيف. الساتان رائع لمناطق المعيشة. النصف لامع/اللامع مثالي للمطابخ والحمامات والزخارف لأنه متين للغاية وقابل للغسل.'
  },
  {
    id: 2,
    question: 'How much paint do I need for my project?',
    questionAr: 'كم مقدار الدهان الذي أحتاجه لمشروعي؟',
    answer: 'As a general rule, one gallon of our premium paint covers about 350-400 square feet with one coat. To calculate, multiply the wall length by the ceiling height for each wall, add them together, and subtract the area of doors and windows.',
    answerAr: 'كقاعدة عامة، يغطي جالون واحد من دهاننا الفاخر حوالي 350-400 قدم مربع بطبقة واحدة. للحساب، اضرب طول الجدار في ارتفاع السقف لكل جدار، واجمعها معاً، واطرح مساحة الأبواب والنوافذ.'
  },
  {
    id: 3,
    question: 'Do I need to use a primer first?',
    questionAr: 'هل أحتاج إلى استخدام أساس أولاً؟',
    answer: 'Primer is essential when painting new drywall, bare wood, or when making a dramatic color change (especially dark to light). However, many of our premium paints like StormShield are self-priming for previously painted surfaces in good condition.',
    answerAr: 'الأساس ضروري عند دهان الجدران الجافة الجديدة أو الخشب العاري أو عند إجراء تغيير جذري في اللون (خاصة من الداكن إلى الفاتح). ومع ذلك، العديد من دهاناتنا الفاخرة ذاتية التأسيس للأسطح المدهونة سابقاً في حالة جيدة.'
  },
  {
    id: 4,
    question: 'How long does the paint take to dry?',
    questionAr: 'كم يستغرق الدهان ليجف؟',
    answer: 'Most of our water-based interior paints are dry to the touch in 1-2 hours, and can be recoated in 4 hours. However, it takes about 14-30 days for paint to fully cure and reach its maximum durability and washability.',
    answerAr: 'معظم دهاناتنا الداخلية المائية تجف للمس في غضون ساعة إلى ساعتين، ويمكن إعادة طلائها في غضون 4 ساعات. ومع ذلك، يستغرق الدهان حوالي 14-30 يوماً ليجف تماماً ويصل إلى أقصى درجات المتانة وقابلية الغسل.'
  },
  {
    id: 5,
    question: 'Are your paints safe for children and pets?',
    questionAr: 'هل دهاناتكم آمنة للأطفال والحيوانات الأليفة؟',
    answer: 'Yes! Our interior lines, especially EcoNature and VelvetTouch, feature Zero-VOC or ultra-low VOC formulations. They are non-toxic, have virtually no odor, and are perfectly safe for nurseries, bedrooms, and homes with pets.',
    answerAr: 'نعم! تتميز خطوطنا الداخلية بتركيبات خالية من أو منخفضة جداً في المركبات العضوية المتطايرة. إنها غير سامة، وليس لها رائحة تقريباً، وآمنة تماماً لغرف الأطفال وغرف النوم والمنازل التي بها حيوانات أليفة.'
  }
]

const activeIndex = ref<number | null>(0) // First item open by default

const toggleAccordion = (index: number) => {
  activeIndex.value = activeIndex.value === index ? null : index
}
</script>

<template>
  <div class="faq-accordion flex flex-col gap-4">
    <div 
      v-for="(faq, index) in faqs" 
      :key="faq.id"
      class="border border-border rounded-xl bg-white dark:bg-card overflow-hidden transition-all duration-300"
      :class="{ 'ring-2 ring-primary/20 border-primary/50 shadow-md': activeIndex === index }"
    >
      <button 
        @click="toggleAccordion(index)"
        class="w-full flex items-center justify-between p-6 text-left rtl:text-right focus:outline-none focus-visible:bg-surface transition-colors"
      >
        <span class="font-bold text-lg pr-4 rtl:pr-0 rtl:pl-4" :class="activeIndex === index ? 'text-primary' : 'text-text'">
          {{ languageStore.locale === 'ar' ? faq.questionAr : faq.question }}
        </span>
        <div class="shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors" :class="activeIndex === index ? 'bg-primary/10 text-primary' : 'bg-surface text-text-muted'">
          <Minus v-if="activeIndex === index" class="w-4 h-4" />
          <Plus v-else class="w-4 h-4" />
        </div>
      </button>
      
      <!-- Accordion Content transition -->
      <div 
        class="grid transition-all duration-300 ease-in-out"
        :class="activeIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
      >
        <div class="overflow-hidden">
          <div class="p-6 pt-0 text-text-muted leading-relaxed border-t border-border mt-2">
            {{ languageStore.locale === 'ar' ? faq.answerAr : faq.answer }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
