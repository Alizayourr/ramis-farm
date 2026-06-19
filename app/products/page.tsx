import type { Metadata } from 'next'
import ProductCatalog from '@/components/ProductCatalog'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Our Products — Rami's Farm",
  description: 'Browse our full range of fresh organic dairy products: laban, labne, milk, cheese, and traditional Lebanese mouneh.',
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-farm-cream">
      {/* Page Header */}
      <div className="bg-farm-green-800 text-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-farm-green-200 text-sm font-medium tracking-widest uppercase mb-3">
            100% Organic · No Chemicals · Fresh Daily
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Our Products
          </h1>
          <p className="text-farm-green-100 text-lg max-w-xl mx-auto">
            Everything is made by hand on our farm in Lebanon, using the same recipes
            passed down through generations.
          </p>
        </div>
      </div>

      <ProductCatalog />

      {/* Bottom CTA */}
      <div className="text-center py-16 px-4">
        <p className="text-stone-600 mb-4 text-lg">Ready to order?</p>
        <Link
          href="/book"
          className="inline-block bg-farm-green-700 hover:bg-farm-green-800 text-white font-semibold px-8 py-4 rounded-full transition-colors shadow-lg"
        >
          Book a Pickup Appointment
        </Link>
      </div>
    </div>
  )
}
