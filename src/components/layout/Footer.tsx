import { motion } from 'framer-motion'
import { Clock, MapPin, Phone, Mail, ArrowUp } from 'lucide-react'

const footerLinks = [
  { label: 'Start', href: '#' },
  { label: 'Unser Menü', href: '#menu' },
  { label: 'Lieferung', href: '#' },
  { label: 'Shop', href: '#burger' },
  { label: 'Kontakt', href: '#footer' },
]

function FacebookIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}

function TwitterIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-dark text-white" id="footer">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">

          {/* Col 1: Brand + socials */}
          <div>
            <a href="#" className="inline-block mb-5">
              <span className="font-heading font-black text-2xl tracking-tight">
                Schnell<span className="text-primary">Biss</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Köstliche Burger und Fast Food in Deutschland. Frisch zubereitet, blitzschnell geliefert.
            </p>
            <div className="flex gap-2.5">
              {[
                { Icon: FacebookIcon, label: 'Facebook' },
                { Icon: TwitterIcon, label: 'Twitter' },
                { Icon: InstagramIcon, label: 'Instagram' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-200 cursor-pointer"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Links */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-5">
              Links
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-200 cursor-pointer flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-primary rounded-full group-hover:w-2 transition-all duration-200" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Öffnungszeiten */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-5">
              Öffnungszeiten
            </h3>
            <ul className="space-y-3">
              {[
                { day: 'Mo – Fr', time: '09:00 – 21:00 Uhr' },
                { day: 'Samstag', time: '09:00 – 22:00 Uhr' },
                { day: 'Sonntag', time: '10:00 – 20:00 Uhr' },
              ].map(({ day, time }) => (
                <li key={day} className="flex items-start gap-2">
                  <Clock className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span className="text-gray-400 text-sm">
                    <span className="text-white font-medium">{day}:</span> {time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Kontakt + Newsletter */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-5">
              Kontakt
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="text-gray-400 text-sm">Berliner Str. 785, Büro 478,<br />10115 Berlin</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-primary flex-shrink-0" aria-hidden="true" />
                <a href="tel:+4930123456" className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">
                  +49 30 123 456 78
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-primary flex-shrink-0" aria-hidden="true" />
                <a href="mailto:info@schnellbiss.de" className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">
                  info@schnellbiss.de
                </a>
              </li>
            </ul>

            {/* Newsletter */}
            <div>
              <p className="font-heading font-bold text-white text-xs uppercase tracking-wider mb-3">
                Newsletter abonnieren
              </p>
              <form
                className="flex gap-2"
                onSubmit={(e) => e.preventDefault()}
                aria-label="Newsletter-Anmeldung"
              >
                <input
                  type="email"
                  placeholder="Ihre E-Mail-Adresse"
                  className="flex-1 bg-white/10 text-white placeholder-gray-500 text-xs px-3 py-2.5 rounded-sm border border-white/10 focus:outline-none focus:border-primary transition-colors"
                  aria-label="E-Mail-Adresse für Newsletter"
                />
                <button
                  type="submit"
                  className="bg-primary text-white font-heading font-bold text-xs px-4 py-2.5 rounded-sm hover:bg-red-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
                >
                  OK
                </button>
              </form>
              <label className="flex items-start gap-2 mt-2.5 cursor-pointer">
                <input type="checkbox" className="mt-0.5 accent-primary" aria-label="Ich stimme der Datenschutzerklärung zu" />
                <span className="text-gray-500 text-[11px] leading-relaxed">
                  Ich stimme der{' '}
                  <a href="#" className="text-primary hover:underline">Datenschutzerklärung</a>{' '}
                  zu.
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-gray-500 text-xs">
            SchnellBiss GmbH © 2025. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors cursor-pointer">Datenschutz</a>
            <a href="#" className="hover:text-white transition-colors cursor-pointer">Impressum</a>
            <a href="#" className="hover:text-white transition-colors cursor-pointer">AGB</a>
          </div>
        </div>
      </div>

      {/* Scroll to top */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 w-11 h-11 bg-primary text-white rounded-full flex items-center justify-center shadow-xl hover:bg-red-700 transition-colors cursor-pointer z-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        aria-label="Zum Seitenanfang scrollen"
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  )
}
