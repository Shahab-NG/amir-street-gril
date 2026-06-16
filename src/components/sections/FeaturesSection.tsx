import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, ShoppingCart, Eye } from 'lucide-react'
import { burgerProducts } from '../../data'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

function ProductCard({ product }: { product: typeof burgerProducts[0] }) {
  const [wished, setWished] = useState(false)

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null

  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      className="bg-cream border border-[#E8D8B0] rounded-xl overflow-hidden hover:shadow-xl hover:shadow-black/10 transition-shadow duration-300 cursor-pointer group"
    >
      {/* Image area — matches cream bg for seamless look */}
      <div className="relative overflow-hidden bg-cream aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          width={500}
          height={500}
        />

        {/* Discount badge */}
        {discount && (
          <span className="absolute top-3 left-3 bg-primary text-white text-xs font-heading font-black px-2.5 py-1 rounded-full shadow">
            -{discount}%
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={(e) => { e.stopPropagation(); setWished(!wished) }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            wished ? 'bg-primary text-white' : 'bg-white/80 text-gray-400 hover:text-primary backdrop-blur-sm'
          }`}
          aria-label={wished ? `${product.name} aus Wunschliste entfernen` : `${product.name} zur Wunschliste`}
          aria-pressed={wished}
        >
          <Heart className={`w-3.5 h-3.5 ${wished ? 'fill-white' : ''}`} />
        </button>

        {/* Quick View hover overlay */}
        <div className="absolute inset-0 bg-dark/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <button className="flex items-center gap-1.5 bg-white text-dark font-heading font-bold text-xs px-5 py-2 rounded-full shadow-lg hover:bg-primary hover:text-white transition-colors duration-200 cursor-pointer">
            <Eye className="w-3 h-3" />
            Schnellansicht
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 bg-cream">
        <h3 className="font-heading font-bold text-dark text-sm mb-1.5 line-clamp-2 group-hover:text-primary transition-colors duration-200">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mb-3">
          {product.originalPrice && (
            <span className="text-gray-400 line-through text-xs">
              {product.originalPrice.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
            </span>
          )}
          <span className="font-heading font-black text-primary text-base">
            {product.price.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
          </span>
        </div>
        {/* <button className="w-full flex items-center justify-center gap-1.5 bg-dark text-white font-heading font-bold text-xs py-2.5 rounded-sm hover:bg-primary transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <ShoppingCart className="w-3.5 h-3.5" />
          In den Warenkorb
        </button> */}
      </div>
    </motion.article>
  )
}

export default function BurgersGrid() {
  return (
    <section className="py-24 bg-cream relative overflow-hidden" id="burger" aria-labelledby="burger-heading">

      {/* KÖSTLICH watermark behind heading */}
      <div
        className="absolute inset-0 flex items-start justify-center pointer-events-none select-none pt-16"
        aria-hidden="true"
      >
        <span
          className="font-heading font-black text-[#E8D5A0]/50 whitespace-nowrap uppercase tracking-widest leading-none"
          style={{ fontSize: 'clamp(60px, 13vw, 160px)' }}
        >
          KÖSTLICH
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <p className="font-heading font-bold text-primary text-xs uppercase tracking-[0.28em] mb-3">
            Unsere Burger
          </p>
          <h2
            id="burger-heading"
            className="font-heading font-black text-4xl sm:text-5xl text-dark leading-tight"
          >
            Ihre Top-Wahl
          </h2>
        </motion.div>

        {/* Product grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {burgerProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 font-heading font-bold text-xs text-dark hover:text-primary border-b-2 border-primary pb-0.5 transition-colors cursor-pointer uppercase tracking-wider"
          >
            Alle Burger ansehen →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
