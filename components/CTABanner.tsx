import Link from 'next/link'

export default function CTABanner() {
  return (
    <section className="py-20 px-4 bg-farm-green-800 relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 bg-hero-pattern opacity-30" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <span className="text-farm-green-300 text-3xl mb-4 block">🌿</span>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
          Ready for Real Food?
        </h2>
        <p className="text-farm-green-200 text-lg mb-8 max-w-xl mx-auto">
          Book a pickup appointment today and experience the difference of
          fresh organic produce straight from Rami&apos;s Farm.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/book"
            className="bg-white text-farm-green-800 font-bold px-10 py-4 rounded-full hover:bg-farm-green-50 transition-all shadow-2xl text-base"
          >
            Book Your Pickup Now
          </Link>
          <Link
            href="/products"
            className="border-2 border-farm-green-300 text-farm-green-100 font-semibold px-8 py-4 rounded-full hover:border-white hover:text-white transition-all text-base"
          >
            Browse Products
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-8 mt-12 text-farm-green-300 text-sm">
          <span>📞 Call us: +961 3 000 000</span>
          <span>⏰ Open Sat–Thu, 8 am – 6 pm</span>
        </div>
      </div>
    </section>
  )
}
