'use client'

import { useState } from 'react'
import Image from 'next/image'
import { products, categoryLabels, type ProductCategory } from '@/lib/products'

const categories: ('all' | ProductCategory)[] = ['all', 'dairy', 'cheese', 'mouneh']

export default function ProductCatalog() {
  const [active, setActive] = useState<'all' | ProductCategory>('all')

  const filtered = active === 'all' ? products : products.filter((p) => p.category === active)

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all border ${
              active === cat
                ? 'bg-farm-green-700 text-white border-farm-green-700 shadow'
                : 'bg-white text-stone-600 border-stone-200 hover:border-farm-green-400 hover:text-farm-green-700'
            }`}
          >
            {cat === 'all' ? '🌿 All Products' : categoryLabels[cat]}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-stone-100"
          >
            <div className="relative h-52 bg-farm-green-50">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3">
                <span className="bg-white/90 backdrop-blur text-farm-green-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
                  {categoryLabels[product.category]}
                </span>
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-display font-bold text-farm-green-800 text-lg leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-stone-400 text-sm font-arabic">{product.nameAr}</p>
                </div>
                <span className="text-2xl">{product.emoji}</span>
              </div>
              <p className="text-stone-500 text-sm leading-relaxed mb-3">
                {product.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-stone-400 bg-stone-50 px-3 py-1 rounded-full">
                  {product.unit}
                </span>
                {product.featured && (
                  <span className="text-xs text-farm-green-600 font-medium">★ Popular</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-stone-400 text-sm mt-10">
        Prices are discussed during booking confirmation call · All products made fresh to order
      </p>
    </div>
  )
}
