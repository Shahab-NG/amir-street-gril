import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { testimonials } from '../../data'
import Button from '../ui/Button'

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1))

  const t = testimonials[current]

  return (
    <section className="py-20 bg-surface overflow-hidden" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-heading font-bold text-primary text-xs uppercase tracking-[0.25em] mb-3">
              Kundenstimmen
            </p>
            <h2
              id="testimonials-heading"
              className="font-heading font-black text-4xl sm:text-5xl text-dark mb-4 leading-tight"
            >
              Schnell essen &amp;{' '}
              <span className="font-display italic text-primary">weiter geht's</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              Köstliche Burger, blitzschnell serviert – dafür stehen wir jeden Tag. Unsere Gäste
              kommen immer wieder, weil Qualität und Geschwindigkeit bei uns keine Kompromisse kennen.
            </p>
            <Button variant="primary" size="md">
              Menü ansehen
            </Button>
          </motion.div>

          {/* Right: testimonial carousel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-xl shadow-black/8 p-8 lg:p-10">
              {/* Quote icon */}
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Quote className="w-6 h-6 text-primary fill-primary/20" aria-hidden="true" />
              </div>

              {/* Testimonial text */}
              <div className="min-h-[100px] mb-8">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={t.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="text-gray-600 text-lg leading-relaxed italic"
                  >
                    „{t.text}"
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Author */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`author-${t.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-4 pt-6 border-t border-gray-100"
                >
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-14 h-14 rounded-full object-cover ring-3 ring-primary/20"
                    loading="lazy"
                    width={56}
                    height={56}
                  />
                  <div>
                    <p className="font-heading font-bold text-dark">{t.name}</p>
                    <p className="text-sm text-gray-400">{t.location}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center gap-3 mt-6">
                <button
                  onClick={prev}
                  className="w-10 h-10 border-2 border-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:border-primary hover:text-primary transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label="Vorheriges Kundenfeedback"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  aria-label="Nächstes Kundenfeedback"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Dots */}
                <div className="flex gap-1.5 ml-2" role="tablist" aria-label="Testimonials">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      role="tab"
                      aria-selected={i === current}
                      aria-label={`Feedback ${i + 1}`}
                      onClick={() => setCurrent(i)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        i === current ? 'w-6 bg-primary' : 'w-2 bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative element */}
            <div
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-2xl pointer-events-none"
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
