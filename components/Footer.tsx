import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-farm-green-900 text-farm-green-100">
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🌿</span>
            <span className="font-display font-bold text-xl text-white">
              Rami&apos;s Farm
            </span>
          </div>
          <p className="text-sm text-farm-green-300 leading-relaxed">
            Pure organic dairy and mouneh from the Lebanese mountains.
            No chemicals, no shortcuts — just real food.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {[
              { href: '/', label: 'Home' },
              { href: '/products', label: 'Our Products' },
              { href: '/about', label: 'About Us' },
              { href: '/book', label: 'Book a Pickup' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-white mb-3">Get in Touch</h3>
          <ul className="space-y-2 text-sm text-farm-green-300">
            <li className="flex items-center gap-2">
              <span>📍</span>
              <span>Lebanese Mountains, Lebanon</span>
            </li>
            <li className="flex items-center gap-2">
              <span>📞</span>
              <a href="tel:+9613000000" className="hover:text-white transition-colors">
                +961 3 000 000
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span>✉️</span>
              <a href="mailto:hello@ramisfarm.com" className="hover:text-white transition-colors">
                hello@ramisfarm.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span>⏰</span>
              <span>Pickups: Sat – Thu, 8 am – 6 pm</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-farm-green-800 text-center py-4 text-xs text-farm-green-400 px-4">
        © {new Date().getFullYear()} Rami&apos;s Farm. All rights reserved.
      </div>
    </footer>
  )
}
