import Link from 'next/link'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?w=1600&auto=format&fit=crop&q=80"
          alt="Farm landscape Lebanon"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-farm-green-900/90 via-farm-green-900/70 to-farm-green-900/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <div className="max-w-lg">
          <span className="inline-block bg-farm-green-600/80 text-white text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
            🌿 100% Organic · No Chemicals · Lebanon
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            Pure Dairy,
            <br />
            <span className="text-farm-green-300">Straight from</span>
            <br />
            Our Farm
          </h1>
          <p className="text-farm-green-100 text-lg leading-relaxed mb-8">
            Fresh laban, labne, milk, cheese, and traditional mouneh — made by hand
            on our Lebanese mountain farm, with zero chemicals and full love.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/book"
              className="bg-white text-farm-green-800 font-bold px-8 py-4 rounded-full hover:bg-farm-green-50 transition-all shadow-xl text-base"
            >
              Book a Pickup
            </Link>
            <Link
              href="/products"
              className="border-2 border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-all text-base"
            >
              See Our Products
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6 mt-10">
            {[
              { icon: '🐄', label: 'Free-range animals' },
              { icon: '🚫', label: 'Zero additives' },
              { icon: '🏔️', label: 'Lebanese mountains' },
            ].map((b) => (
              <div key={b.label} className="flex items-center gap-2 text-farm-green-200 text-sm">
                <span className="text-lg">{b.icon}</span>
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z" fill="#fef9ee" />
        </svg>
      </div>
    </section>
  )
}
