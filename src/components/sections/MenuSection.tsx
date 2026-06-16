import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, ShoppingCart, Eye } from 'lucide-react'
import { sauceProducts } from '../../data'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

function SauceCard({ sauce }: { sauce: typeof sauceProducts[0] }) {
  const [wished, setWished] = useState(false)

  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      className="bg-cream border border-[#E8D8B0] rounded-xl overflow-hidden hover:shadow-xl hover:shadow-black/10 transition-shadow duration-300 cursor-pointer group"
    >
      <div className="relative overflow-hidden bg-cream aspect-square">
        <img
          src={sauce.image}
          alt={sauce.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          width={400}
          height={400}
        />
        <button
          onClick={(e) => { e.stopPropagation(); setWished(!wished) }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            wished ? 'bg-primary text-white' : 'bg-white/80 text-gray-400 hover:text-primary backdrop-blur-sm'
          }`}
          aria-label={wished ? `${sauce.name} aus Wunschliste entfernen` : `${sauce.name} zur Wunschliste`}
          aria-pressed={wished}
        >
          <Heart className={`w-3.5 h-3.5 ${wished ? 'fill-white' : ''}`} />
        </button>
        <div className="absolute inset-0 bg-dark/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <button className="flex items-center gap-1.5 bg-white text-dark font-heading font-bold text-xs px-4 py-2 rounded-full shadow-lg hover:bg-primary hover:text-white transition-colors duration-200 cursor-pointer">
            <Eye className="w-3 h-3" />
            Schnellansicht
          </button>
        </div>
      </div>
      <div className="p-4 bg-cream text-center">
        <h3 className="font-heading font-bold text-dark text-sm mb-1.5 group-hover:text-primary transition-colors duration-200">
          {sauce.name}
        </h3>
        <p className="font-heading font-black text-primary text-base mb-3">
          {sauce.price.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
        </p>
        <button className="w-full flex items-center justify-center gap-1.5 bg-dark text-white font-heading font-bold text-xs py-2.5 rounded-sm hover:bg-primary transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <ShoppingCart className="w-3.5 h-3.5" />
          In den Warenkorb
        </button>
      </div>
    </motion.article>
  )
}

export default function SaucesSection() {
  return (
    <section className="py-20 bg-cream relative overflow-hidden" id="saucen" aria-labelledby="sauces-heading">
      {/* Watermark */}
      <div
        className="absolute inset-0 flex items-start justify-center pointer-events-none select-none pt-10"
        aria-hidden="true"
      >
        <span
          className="font-heading font-black text-[#E8D5A0]/50 whitespace-nowrap uppercase tracking-widest leading-none"
          style={{ fontSize: 'clamp(50px, 11vw, 140px)' }}
        >
          SOSSEN
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <p className="font-heading font-bold text-primary text-xs uppercase tracking-[0.28em] mb-3">
            Kombinieren &amp; genießen
          </p>
          <h2 id="sauces-heading" className="font-heading font-black text-4xl sm:text-5xl text-dark leading-tight">
            Wählen Sie Ihre Soße
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {sauceProducts.map((sauce) => (
            <SauceCard key={sauce.id} sauce={sauce} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
