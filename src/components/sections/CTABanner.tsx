import { motion } from 'framer-motion'
import Button from '../ui/Button'

export default function FreeFriesBanner() {
  return (
    <section
      className="relative py-0 overflow-hidden"
      aria-label="Aktion: Kostenlose Pommes"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[420px]">

        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="bg-primary flex items-center px-8 py-16 lg:px-14 order-2 lg:order-1"
        >
          <div>
            <p className="font-heading font-bold text-white/70 text-xs uppercase tracking-[0.25em] mb-4">
              Exklusives Angebot
            </p>
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white mb-5 leading-tight">
              Genuss unserer{' '}
              <span className="font-display italic">schnellen &amp; leckeren</span>{' '}
              Mahlzeiten
            </h2>
            <p className="text-white/80 leading-relaxed mb-3 max-w-md">
              Bestellen Sie jetzt und erhalten Sie bei jeder Bestellung{' '}
              <strong className="text-white">kostenlose Pommes Frites</strong> dazu!
            </p>
            <p className="text-secondary font-heading font-black text-lg mb-8">
              Gratis Pommes zu jeder Bestellung!
            </p>
            <Button
              variant="dark"
              size="md"
              className="bg-white text-primary hover:bg-secondary hover:text-dark font-heading font-black"
            >
              Jetzt probieren
            </Button>

            {/* Promo code */}
            <div className="mt-6 inline-flex items-center gap-3 bg-white/15 text-white px-5 py-3 rounded-full backdrop-blur-sm">
              <span className="text-white/70 text-sm">Code:</span>
              <span className="font-heading font-black tracking-widest">POMMES50</span>
            </div>
          </div>
        </motion.div>

        {/* Right: image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden min-h-[300px] order-1 lg:order-2"
        >
          <img
            src="/big-menu-3-copyright.png"
            alt="Knusprige Pommes Frites frisch zubereitet"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-primary/30" aria-hidden="true" />

          {/* Floating badge */}
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-3, 3, -3] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-8 right-8 bg-secondary text-dark font-heading font-black text-center px-6 py-4 rounded-2xl shadow-2xl"
          >
            <p className="text-3xl font-black">GRATIS</p>
            <p className="text-xs font-bold uppercase tracking-wider">Pommes Frites</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
