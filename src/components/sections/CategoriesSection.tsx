import { motion } from 'framer-motion'
import { menuItems } from '../../data'

export default function MenuList() {
  return (
    <section className="py-20 bg-white" id="menu" aria-labelledby="menu-heading">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: heading + image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-heading font-bold text-primary text-xs uppercase tracking-[0.25em] mb-3">
              Unsere Speisekarte
            </p>
            <h2
              id="menu-heading"
              className="font-heading font-black text-4xl sm:text-5xl text-dark mb-6 leading-tight"
            >
              Für den kleinen{' '}
              <span className="font-display italic text-primary">Hunger!</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-8 text-sm">
              Von saftigen Burgern bis hin zu frischen Salaten – bei SchnellBiss findet jeder
              das Richtige. Schnell, frisch und immer lecker.
            </p>

            <div className="relative rounded-2xl overflow-hidden h-64 lg:h-72 shadow-xl shadow-black/10">
              <img
                src="https://images.unsplash.com/photo-1610440042657-612c34d95e9f?w=700&h=400&q=85&fit=crop"
                alt="Frische Fast-Food-Gerichte bei SchnellBiss"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="bg-primary text-white font-heading font-bold text-xs px-4 py-2 rounded-full">
                  Täglich frisch zubereitet
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: dotted price list */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul aria-label="Speisekarte mit Preisen">
              {menuItems.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="group"
                >
                  <a
                    href="#"
                    className="flex items-start gap-3 py-5 border-b border-dashed border-gray-200 last:border-b-0 hover:border-primary/50 transition-colors duration-200 cursor-pointer"
                  >
                    <span className="flex-shrink-0 w-7 h-7 bg-cream group-hover:bg-primary text-gray-400 group-hover:text-white rounded-full text-[11px] font-heading font-black flex items-center justify-center transition-colors duration-200 mt-0.5">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-heading font-bold text-dark group-hover:text-primary transition-colors duration-200 text-sm leading-tight">
                          {item.name}
                        </h3>
                        <span className="font-heading font-black text-primary text-sm whitespace-nowrap flex-shrink-0">
                          {item.price.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
                        </span>
                      </div>
                      <p className="text-gray-400 text-xs mt-1 leading-relaxed">{item.description}</p>
                    </div>
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-8"
            >
              <a
                href="#"
                className="inline-flex items-center gap-2 font-heading font-bold text-xs text-dark border-b-2 border-primary pb-0.5 hover:text-primary transition-colors cursor-pointer uppercase tracking-wider"
              >
                Vollständige Speisekarte →
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
