export interface Product {
  id: number
  name: string
  nameAr: string
  category: 'interior' | 'exterior' | 'specialty' | 'primer'
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  description: string
  descriptionAr: string
  color: string
  gradient: string
  coverage: string
  dryTime: string
  finish: string
  base: string
  voc: string
  sizes: string[]
  features: string[]
  featuresAr: string[]
  isFeatured: boolean
  isNew?: boolean
  isBestseller?: boolean
  image: string
  images: string[]
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Royal Silk Interior',
    nameAr: 'رويال سيلك الداخلي',
    category: 'exterior',
    price: 89.99,
    originalPrice: 119.99,
    rating: 4.9,
    reviews: 342,
    description: 'Ultra-premium interior paint with a silky smooth finish. Superior coverage in a single coat with exceptional color retention.',
    descriptionAr: 'دهان داخلي فائق الجودة بلمسة حريرية ناعمة. تغطية فائقة بطبقة واحدة مع ثبات لون استثنائي.',
    color: '#2563EB',
    gradient: 'linear-gradient(135deg, #2563EB, #3B82F6)',
    coverage: '400 sq ft/gallon',
    dryTime: '2-4 hours',
    finish: 'Silk Matte',
    base: 'Water-based Acrylic',
    voc: 'Ultra Low (<50 g/L)',
    sizes: ['1 Gallon', '5 Gallons', '15 Gallons'],
    features: ['One-coat coverage', 'Washable & scrubbable', 'Zero-VOC formula', 'Fade resistant', 'Mildew resistant'],
    featuresAr: ['تغطية بطبقة واحدة', 'قابل للغسل والفرك', 'خالي من المركبات العضوية', 'مقاوم للبهتان', 'مقاوم للعفن'],
    isFeatured: true,
    isBestseller: true,
    image: '/assets/images/products/1.jpeg',
    images: ['/assets/images/products/2.jpeg', '/assets/images/products/3.jpeg', '/assets/images/products/4.jpeg']
  },
  {
    id: 2,
    name: 'Royal Silk Interior',
    nameAr: 'رويال سيلك الداخلي',
    category: 'interior',
    price: 89.99,
    originalPrice: 119.99,
    rating: 4.9,
    reviews: 342,
    description: 'Ultra-premium interior paint with a silky smooth finish. Superior coverage in a single coat with exceptional color retention.',
    descriptionAr: 'دهان داخلي فائق الجودة بلمسة حريرية ناعمة. تغطية فائقة بطبقة واحدة مع ثبات لون استثنائي.',
    color: '#2563EB',
    gradient: 'linear-gradient(135deg, #2563EB, #3B82F6)',
    coverage: '400 sq ft/gallon',
    dryTime: '2-4 hours',
    finish: 'Silk Matte',
    base: 'Water-based Acrylic',
    voc: 'Ultra Low (<50 g/L)',
    sizes: ['1 Gallon', '5 Gallons', '15 Gallons'],
    features: ['One-coat coverage', 'Washable & scrubbable', 'Zero-VOC formula', 'Fade resistant', 'Mildew resistant'],
    featuresAr: ['تغطية بطبقة واحدة', 'قابل للغسل والفرك', 'خالي من المركبات العضوية', 'مقاوم للبهتان', 'مقاوم للعفن'],
    isFeatured: true,
    isBestseller: true,
    image: '/assets/images/products/1.jpeg',
    images: ['/assets/images/products/2.jpeg', '/assets/images/products/3.jpeg', '/assets/images/products/4.jpeg']
  },
  {
    id: 3,
    name: 'Royal Silk Interior',
    nameAr: 'رويال سيلك الداخلي',
    category: 'interior',
    price: 89.99,
    originalPrice: 119.99,
    rating: 4.9,
    reviews: 342,
    description: 'Ultra-premium interior paint with a silky smooth finish. Superior coverage in a single coat with exceptional color retention.',
    descriptionAr: 'دهان داخلي فائق الجودة بلمسة حريرية ناعمة. تغطية فائقة بطبقة واحدة مع ثبات لون استثنائي.',
    color: '#2563EB',
    gradient: 'linear-gradient(135deg, #2563EB, #3B82F6)',
    coverage: '400 sq ft/gallon',
    dryTime: '2-4 hours',
    finish: 'Silk Matte',
    base: 'Water-based Acrylic',
    voc: 'Ultra Low (<50 g/L)',
    sizes: ['1 Gallon', '5 Gallons', '15 Gallons'],
    features: ['One-coat coverage', 'Washable & scrubbable', 'Zero-VOC formula', 'Fade resistant', 'Mildew resistant'],
    featuresAr: ['تغطية بطبقة واحدة', 'قابل للغسل والفرك', 'خالي من المركبات العضوية', 'مقاوم للبهتان', 'مقاوم للعفن'],
    isFeatured: true,
    isBestseller: true,
    image: '/assets/images/products/3.jpeg',
    images: ['/assets/images/products/5.jpeg', '/assets/images/products/6.jpeg', '/assets/images/products/1.jpeg']
  },
  {
    id: 4,
    name: 'Royal Silk Interior',
    nameAr: 'رويال سيلك الداخلي',
    category: 'interior',
    price: 89.99,
    originalPrice: 119.99,
    rating: 4.9,
    reviews: 342,
    description: 'Ultra-premium interior paint with a silky smooth finish. Superior coverage in a single coat with exceptional color retention.',
    descriptionAr: 'دهان داخلي فائق الجودة بلمسة حريرية ناعمة. تغطية فائقة بطبقة واحدة مع ثبات لون استثنائي.',
    color: '#2563EB',
    gradient: 'linear-gradient(135deg, #2563EB, #3B82F6)',
    coverage: '400 sq ft/gallon',
    dryTime: '2-4 hours',
    finish: 'Silk Matte',
    base: 'Water-based Acrylic',
    voc: 'Ultra Low (<50 g/L)',
    sizes: ['1 Gallon', '5 Gallons', '15 Gallons'],
    features: ['One-coat coverage', 'Washable & scrubbable', 'Zero-VOC formula', 'Fade resistant', 'Mildew resistant'],
    featuresAr: ['تغطية بطبقة واحدة', 'قابل للغسل والفرك', 'خالي من المركبات العضوية', 'مقاوم للبهتان', 'مقاوم للعفن'],
    isFeatured: true,
    isBestseller: true,
    image: '/assets/images/products/4.jpeg',
    images: ['/assets/images/products/5.jpeg', '/assets/images/products/6.jpeg', '/assets/images/products/2.jpeg']
  }
]

export function getProductById(id: number): Product | undefined {
  return products.find(p => p.id === id)
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.isFeatured)
}

export function getRelatedProducts(id: number, limit = 4): Product[] {
  const product = getProductById(id)
  if (!product) return []
  return products.filter(p => p.id !== id && p.category === product.category).slice(0, limit)
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'all') return products
  return products.filter(p => p.category === category)
}
