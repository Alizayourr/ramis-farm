import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: "About — Rami's Farm",
  description: "Learn about Rami's Farm — our story, our values, and our commitment to organic, chemical-free farming in Lebanon.",
}

const values = [
  {
    icon: '🌿',
    title: 'No Chemicals, Ever',
    description:
      'We never use pesticides, hormones, or preservatives. What leaves our farm is exactly what nature made.',
  },
  {
    icon: '🐄',
    title: 'Happy Animals',
    description:
      'Our cows and goats roam freely on natural pastures. Healthy animals produce better milk — it is that simple.',
  },
  {
    icon: '🤲',
    title: 'Made by Hand',
    description:
      'From milking to packaging, every product is handled with care. Small batches mean consistent quality.',
  },
  {
    icon: '🇱🇧',
    title: 'Rooted in Lebanon',
    description:
      'Our recipes are inherited from generations of Lebanese farmers. We are proud to preserve this heritage.',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-farm-cream">
      {/* Header */}
      <div className="bg-farm-green-800 text-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-farm-green-200 text-sm font-medium tracking-widest uppercase mb-3">
            Our Story
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            About Rami&apos;s Farm
          </h1>
          <p className="text-farm-green-100 text-lg max-w-xl mx-auto">
            A family farm rooted in Lebanese tradition, committed to pure and honest food.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <section className="max-w-5xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-display text-3xl font-bold text-farm-green-800 mb-4">
            From Our Land to Your Table
          </h2>
          <p className="text-stone-600 leading-relaxed mb-4">
            Rami&apos;s Farm was born from a simple belief: food should be honest.
            Nestled in the Lebanese mountains, we raise our animals on open pastures,
            free from any chemicals or artificial feeds.
          </p>
          <p className="text-stone-600 leading-relaxed mb-4">
            Every morning we collect fresh milk, and every day our team transforms it
            into laban, labne, cheese, and traditional mouneh using recipes that have
            been in our family for generations.
          </p>
          <p className="text-stone-600 leading-relaxed">
            When you book a pickup with us, you are not just buying a product — you
            are connecting directly with the people and the land that made it.
          </p>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] relative bg-farm-green-100">
          <Image
            src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&auto=format&fit=crop&q=80"
            alt="Lebanese farm landscape"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-farm-green-800 text-center mb-12">
            What We Stand For
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.title} className="text-center">
                <div className="text-5xl mb-4">{v.icon}</div>
                <h3 className="font-semibold text-farm-green-800 mb-2">{v.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center px-4">
        <h2 className="font-display text-2xl font-bold text-farm-green-800 mb-4">
          Come Visit Us
        </h2>
        <p className="text-stone-600 mb-8 max-w-md mx-auto">
          Book a pickup appointment and experience the freshness firsthand.
        </p>
        <Link
          href="/book"
          className="inline-block bg-farm-green-700 hover:bg-farm-green-800 text-white font-semibold px-8 py-4 rounded-full transition-colors shadow-lg"
        >
          Book a Pickup
        </Link>
      </section>
    </div>
  )
}
