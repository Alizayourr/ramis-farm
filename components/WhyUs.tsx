import Image from 'next/image'

const benefits = [
  { icon: '🚫', title: 'Zero Chemicals', desc: 'No pesticides, hormones, or preservatives — ever.' },
  { icon: '🐄', title: 'Free-Range Animals', desc: 'Our cows and goats live on open pastures, stress-free.' },
  { icon: '🤲', title: 'Handcrafted Daily', desc: 'Small batches made by hand every single morning.' },
  { icon: '🏔️', title: 'Mountain Terroir', desc: 'Lebanese altitude gives our milk a distinctive pure taste.' },
  { icon: '🔗', title: 'Farm Direct', desc: 'No middlemen — you get the freshest possible product.' },
  { icon: '🇱🇧', title: 'Heritage Recipes', desc: 'Techniques passed down through generations of Lebanese farmers.' },
]

export default function WhyUs() {
  return (
    <section className="py-20 px-4 bg-farm-cream">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
          <Image
            src="https://images.unsplash.com/photo-1470058869958-2a77ade41c02?w=900&auto=format&fit=crop&q=80"
            alt="Fresh organic dairy products"
            fill
            className="object-cover"
          />
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-xl px-4 py-3 shadow">
            <p className="text-farm-green-800 font-bold text-sm">🌿 Certified Organic</p>
            <p className="text-stone-500 text-xs">No chemicals · No additives</p>
          </div>
        </div>

        {/* Text */}
        <div>
          <span className="text-farm-green-600 font-semibold text-sm tracking-widest uppercase">
            Why choose us
          </span>
          <h2 className="font-display text-4xl font-bold text-farm-green-800 mt-2 mb-6">
            The Difference
            <br />
            You Can Taste
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {benefits.map((b) => (
              <div key={b.title} className="flex items-start gap-3">
                <span className="text-2xl mt-0.5">{b.icon}</span>
                <div>
                  <h3 className="font-semibold text-farm-green-800 text-sm mb-0.5">{b.title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
