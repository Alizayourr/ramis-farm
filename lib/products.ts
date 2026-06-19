export type ProductCategory = 'dairy' | 'cheese' | 'mouneh'

export interface Product {
  id: string
  name: string
  nameAr: string
  category: ProductCategory
  description: string
  unit: string
  image: string
  emoji: string
  featured?: boolean
}

export const products: Product[] = [
  // Dairy
  {
    id: 'laban',
    name: 'Laban',
    nameAr: 'لبن',
    category: 'dairy',
    description: 'Creamy, tangy Lebanese drinking yogurt made fresh every morning from pure cow milk. Naturally probiotic and deeply refreshing.',
    unit: 'per bottle (1L)',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&auto=format&fit=crop&q=80',
    emoji: '🥛',
    featured: true,
  },
  {
    id: 'labne',
    name: 'Labne',
    nameAr: 'لبنة',
    category: 'dairy',
    description: 'Thick, velvety strained yogurt cheese — a Lebanese staple. Perfect with olive oil and thyme for breakfast.',
    unit: 'per jar (500g)',
    image: 'https://images.unsplash.com/photo-1559561853-08451507cbe7?w=600&auto=format&fit=crop&q=80',
    emoji: '🍶',
    featured: true,
  },
  {
    id: 'fresh-milk',
    name: 'Fresh Milk',
    nameAr: 'حليب طازج',
    category: 'dairy',
    description: 'Pure whole milk collected that same morning. Non-homogenized with a rich cream top — the way milk should taste.',
    unit: 'per bottle (1L)',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80',
    emoji: '🐄',
    featured: true,
  },
  {
    id: 'goat-milk',
    name: 'Goat Milk',
    nameAr: 'حليب ماعز',
    category: 'dairy',
    description: 'Lighter and naturally sweet goat milk, easier to digest than cow milk. A favourite for children and sensitive stomachs.',
    unit: 'per bottle (1L)',
    image: 'https://images.unsplash.com/photo-1627384113710-424c9181ebbb?w=600&auto=format&fit=crop&q=80',
    emoji: '🐐',
  },
  {
    id: 'butter',
    name: 'Farm Butter',
    nameAr: 'زبدة بلدية',
    category: 'dairy',
    description: 'Handchurned from fresh cream, our butter has a golden colour and a rich flavour you cannot find in a supermarket.',
    unit: 'per block (250g)',
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&auto=format&fit=crop&q=80',
    emoji: '🧈',
  },
  {
    id: 'ayran',
    name: 'Ayran',
    nameAr: 'عيران',
    category: 'dairy',
    description: 'Chilled, salted yogurt drink — the perfect summer refreshment. Made from our own laban with a pinch of mountain salt.',
    unit: 'per bottle (500ml)',
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&auto=format&fit=crop&q=80',
    emoji: '🧊',
  },

  // Cheese
  {
    id: 'akkawi',
    name: 'Akkawi Cheese',
    nameAr: 'جبنة عكاوي',
    category: 'cheese',
    description: 'Soft, mild white cheese with a slightly salty flavour. Ideal for breakfast, pastries, or melted in knafeh.',
    unit: 'per block (500g)',
    image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=600&auto=format&fit=crop&q=80',
    emoji: '🧀',
    featured: true,
  },
  {
    id: 'halloumi',
    name: 'Halloumi',
    nameAr: 'حلوم',
    category: 'cheese',
    description: 'The king of grilling cheese. Our halloumi holds its shape beautifully on the barbecue and has a satisfying, squeaky bite.',
    unit: 'per block (300g)',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&auto=format&fit=crop&q=80',
    emoji: '🔥',
    featured: true,
  },
  {
    id: 'baladi',
    name: 'Baladi Cheese',
    nameAr: 'جبنة بلدية',
    category: 'cheese',
    description: 'Traditional soft Lebanese country cheese, lightly salted and incredibly fresh. Made the old-fashioned way — no shortcuts.',
    unit: 'per piece (400g)',
    image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=600&auto=format&fit=crop&q=80',
    emoji: '🫙',
  },
  {
    id: 'shanklish',
    name: 'Shanklish',
    nameAr: 'شنكليش',
    category: 'cheese',
    description: 'Aged spiced cheese rolled in thyme and chilli. A bold Lebanese delicacy with complex, earthy flavours.',
    unit: 'per ball (200g)',
    image: 'https://images.unsplash.com/photo-1618354691229-88d013944f6f?w=600&auto=format&fit=crop&q=80',
    emoji: '🌿',
  },

  // Mouneh
  {
    id: 'zaatar',
    name: 'Zaatar Mix',
    nameAr: 'زعتر',
    category: 'mouneh',
    description: 'Hand-picked wild thyme blended with sumac, sesame, and salt. The most essential Lebanese pantry staple.',
    unit: 'per bag (250g)',
    image: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=600&auto=format&fit=crop&q=80',
    emoji: '🌱',
    featured: true,
  },
  {
    id: 'olive-oil',
    name: 'Cold-Pressed Olive Oil',
    nameAr: 'زيت زيتون',
    category: 'mouneh',
    description: 'Single-origin extra-virgin olive oil pressed from our estate olives. Deep green, peppery, and full of life.',
    unit: 'per bottle (750ml)',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80',
    emoji: '🫒',
  },
  {
    id: 'fig-jam',
    name: 'Fig Jam',
    nameAr: 'مربى تين',
    category: 'mouneh',
    description: 'Slow-cooked mountain figs with a little lemon — nothing else. Thick, aromatic, and perfect with labne.',
    unit: 'per jar (400g)',
    image: 'https://images.unsplash.com/photo-1601571786817-c456c2f06a0c?w=600&auto=format&fit=crop&q=80',
    emoji: '🫙',
  },
  {
    id: 'grape-molasses',
    name: 'Grape Molasses (Dibs)',
    nameAr: 'دبس العنب',
    category: 'mouneh',
    description: 'Rich, dark grape molasses from our mountain vineyards — a powerhouse of natural sweetness and iron.',
    unit: 'per jar (500g)',
    image: 'https://images.unsplash.com/photo-1548247416-ec66f4900b2e?w=600&auto=format&fit=crop&q=80',
    emoji: '🍇',
  },
  {
    id: 'pickles',
    name: 'Mixed Pickles',
    nameAr: 'مخللات',
    category: 'mouneh',
    description: 'Crunchy seasonal vegetables pickled in brine with garlic and local spices — naturally fermented, no vinegar shortcuts.',
    unit: 'per jar (700g)',
    image: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600&auto=format&fit=crop&q=80',
    emoji: '🥒',
  },
]

export const categoryLabels: Record<ProductCategory, string> = {
  dairy: '🥛 Dairy',
  cheese: '🧀 Cheese',
  mouneh: '🫙 Mouneh',
}
