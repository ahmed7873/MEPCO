export interface Testimonial {
  id: number
  name: string
  nameAr: string
  role: string
  roleAr: string
  content: string
  contentAr: string
  rating: number
  avatar: string
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    nameAr: 'سارة جونسون',
    role: 'Homeowner',
    roleAr: 'صاحبة منزل',
    content: 'The Royal Silk Interior paint completely transformed my living room. The coverage is incredible and the color is exactly what I wanted. Highly recommended!',
    contentAr: 'لقد غيّر دهان رويال سيلك الداخلي غرفة المعيشة الخاصة بي بالكامل. التغطية مذهلة واللون هو بالضبط ما أردته. أوصي به بشدة!',
    rating: 5,
    avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=2563EB&color=fff'
  },
  {
    id: 2,
    name: 'Michael Chen',
    nameAr: 'مايكل تشين',
    role: 'Interior Designer',
    roleAr: 'مصمم داخلي',
    content: 'As a designer, I need reliable products. ColorCraft never disappoints. Their VelvetTouch Matte finish is my go-to for all luxury residential projects.',
    contentAr: 'كمصمم، أحتاج إلى منتجات موثوقة. كلر كرافت لا تخيب ظني أبداً. تشطيب فلفت تاتش المطفي هو خياري الأول لجميع المشاريع السكنية الفاخرة.',
    rating: 5,
    avatar: 'https://ui-avatars.com/api/?name=Michael+Chen&background=14B8A6&color=fff'
  },
  {
    id: 3,
    name: 'Emily Davis',
    nameAr: 'إميلي ديفيس',
    role: 'Property Manager',
    roleAr: 'مديرة عقارات',
    content: 'We use StormShield for all our exterior renovations. It holds up beautifully against the weather and keeps our properties looking fresh for years.',
    contentAr: 'نحن نستخدم ستورم شيلد لجميع التجديدات الخارجية لدينا. إنه يتحمل الطقس بشكل جميل ويحافظ على مظهر عقاراتنا جديداً لسنوات.',
    rating: 4,
    avatar: 'https://ui-avatars.com/api/?name=Emily+Davis&background=F97316&color=fff'
  }
]
