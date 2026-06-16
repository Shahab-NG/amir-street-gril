import { motion } from 'framer-motion'
import Button from '../ui/Button'

export default function QuickBitesBanner() {
  return (
    <section className="py-0 overflow-hidden bg-dark" aria-label="Aktion: Schnelle Bissen">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[480px]">

        {/* Left: image */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden min-h-[300px] lg:min-h-full"
        >
          <img
            src="/big-menu-1-copyright.png"
            alt="Knuspriges Chicken Sandwich und Onion Rings"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark/60 via-dark/20 to-transparent lg:from-transparent lg:via-dark/20 lg:to-dark/60 lg:bg-gradient-to-l" />
          {/* Floating badge */}
          <div className="absolute top-6 left-6 bg-secondary text-dark font-heading font-black text-xs px-4 py-2 rounded-full uppercase tracking-wider">
            Beliebtes Angebot
          </div>
        </motion.div>

        {/* Right: text */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center px-8 py-16 lg:px-14"
        >
          <div>
            <p className="font-heading font-bold text-primary text-xs uppercase tracking-[0.25em] mb-4">
              Schnelle Bissen
            </p>
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white mb-5 leading-tight">
              Schnelle Bissen für{' '}
              <span className="font-display italic text-secondary">jeden Hunger</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8 max-w-md">
              Ob Chicken Sandwiches, knusprige Onion Rings oder Spezial-Combos – unsere schnellen
              Gerichte sind immer frisch zubereitet und in wenigen Minuten bei Ihnen.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" size="md">
                Jetzt bestellen
              </Button>
              <Button variant="outline" size="md" className="border-white text-white hover:bg-white hover:text-dark">
                Mehr erfahren
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-white/10">
              {[
                { value: '50K+', label: 'Zufriedene Gäste' },
                { value: '28 Min', label: 'Ø Lieferzeit' },
                { value: '4.9★', label: 'Bewertung' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading font-black text-xl text-primary">{stat.value}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
