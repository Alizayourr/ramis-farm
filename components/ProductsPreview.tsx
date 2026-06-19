import Link from 'next/link'
import Image from 'next/image'
import { products } from '@/lib/products'

const featured = products.filter((p) => p.featured)

export default function ProductsPreview() {
  return (
    <section className="py-20 px-4 bg-farm-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-farm-green-600 font-semibold text-sm tracking-widest uppercase">
            Fresh from the source
          </span>
          <h2 className="font-display text-4xl font-bold text-farm-green-800 mt-2 mb-4">
            What We Produce
          </h2>
          <p className="text-stone-500 max-w-xl mx-auto">
            Every item is made on the farm — from milk collection to your jar.
            No intermediaries, no additives.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group"
            >
              <div className="relative h-48 bg-farm-green-50">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-farm-green-600 uppercase tracking-wide">
                    {product.category}
                  </span>
                  <span className="text-lg">{product.emoji}</span>
                </div>
                <h3 className="font-display font-bold text-farm-green-800 text-lg">
                  {product.name}
                  <span className="text-stone-400 font-sans font-normal text-sm ml-2">
                    {product.nameAr}
                  </span>
                </h3>
                <p className="text-stone-500 text-sm mt-1 leading-relaxed line-clamp-2">
                  {product.description}
                </p>
                <p className="text-xs text-stone-400 mt-2">{product.unit}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/products"
            className="inline-block border-2 border-farm-green-700 text-farm-green-700 font-semibold px-8 py-3 rounded-full hover:bg-farm-green-700 hover:text-white transition-all"
          >
            View All Products →
          </Link>
        </div>
      </div>
    </section>
  )
}
