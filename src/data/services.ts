export interface Service {
  id: string
  title: string
  titleAr: string
  description: string
  descriptionAr: string
  icon: string
  features: string[]
  featuresAr: string[]
}

export const services: Service[] = [
  {
    id: 'consultation',
    title: 'Color Consultation',
    titleAr: 'استشارة الألوان',
    description: 'Our expert color consultants will help you find the perfect palette for your space, taking into account lighting, architecture, and your personal style.',
    descriptionAr: 'سيساعدك مستشارو الألوان الخبراء لدينا في العثور على اللوحة المثالية لمساحتك، مع مراعاة الإضاءة والهندسة المعمارية وأسلوبك الشخصي.',
    icon: 'Palette',
    features: ['In-home or virtual consultation', 'Custom color matching', 'Lighting analysis', 'Digital mockups'],
    featuresAr: ['استشارة منزلية أو افتراضية', 'مطابقة ألوان مخصصة', 'تحليل الإضاءة', 'نماذج رقمية']
  },
  {
    id: 'interior',
    title: 'Interior Painting',
    titleAr: 'الدهان الداخلي',
    description: 'Transform your living spaces with our professional interior painting services. We ensure flawless preparation and application for a perfect finish.',
    descriptionAr: 'حوّل مساحات المعيشة الخاصة بك مع خدمات الدهان الداخلي الاحترافية لدينا. نحن نضمن التحضير والتطبيق الخالي من العيوب للحصول على تشطيب مثالي.',
    icon: 'Paintbrush2',
    features: ['Furniture protection', 'Drywall repair', 'Trim and molding', 'Clean working environment'],
    featuresAr: ['حماية الأثاث', 'إصلاح الجدران الجافة', 'الزخارف والقوالب', 'بيئة عمل نظيفة']
  },
  {
    id: 'exterior',
    title: 'Exterior Painting',
    titleAr: 'الدهان الخارجي',
    description: 'Boost your home\'s curb appeal and protect it from the elements with our durable exterior painting solutions.',
    descriptionAr: 'عزز جاذبية منزلك واحمه من العوامل الجوية مع حلول الدهان الخارجي المتينة لدينا.',
    icon: 'Home',
    features: ['Power washing', 'Weather-proofing', 'Wood rot repair', 'Multi-surface application'],
    featuresAr: ['الغسيل بالضغط', 'العزل ضد الطقس', 'إصلاح تعفن الخشب', 'تطبيق متعدد الأسطح']
  }
]
