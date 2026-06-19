import type { Metadata } from 'next'
import BookingForm from '@/components/BookingForm'

export const metadata: Metadata = {
  title: "Book a Pickup — Rami's Farm",
  description: 'Schedule your pickup appointment to collect fresh organic dairy products from our farm in Lebanon.',
}

export default function BookPage() {
  return (
    <div className="min-h-screen bg-farm-cream">
      {/* Page Header */}
      <div className="bg-farm-green-800 text-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-farm-green-200 text-sm font-medium tracking-widest uppercase mb-3">
            Fresh · Organic · Direct from the Farm
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Book a Pickup
          </h1>
          <p className="text-farm-green-100 text-lg max-w-xl mx-auto">
            Choose your products, pick a date and time, and come collect your order
            straight from the source.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <BookingForm />
      </div>
    </div>
  )
}
