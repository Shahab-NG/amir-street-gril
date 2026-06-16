import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    id: 1,
    name: 'Spicy Buffalo Burger',
    price: '3,99 €',
    watermark: ['SPICY', 'BUFFALO'],
    image: '/245_4-1-copyright.png',
    gradientFrom: '#C42000',
    gradientMid:  '#E84000',
    gradientTo:   '#FFA500',
  },
  {
    id: 2,
    name: 'Sunset BBQ Bliss',
    price: '5,49 €',
    watermark: ['SUNSET', 'BBQ BLISS'],
    image: '/245_4-2-copyright.png',
    gradientFrom: '#8B1A1A',
    gradientMid:  '#CC2200',
    gradientTo:   '#FF6600',
  },
  {
    id: 3,
    name: 'Hawaiian Luau',
    price: '4,69 €',
    watermark: ['HAWAIIAN', 'LUAU'],
    image: '/245_4-3-copyright.png',
    gradientFrom: '#B35000',
    gradientMid:  '#E87000',
    gradientTo:   '#FFB300',
  },
]

const AUTO_INTERVAL = 3000
const EASE = [0.22, 1, 0.36, 1] as const

export default function HeroSection() {
  const [current,   setCurrent]   = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused,    setPaused]    = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goTo = useCallback((index: number, dir: number) => {
    setDirection(dir)
    setCurrent(index)
  }, [])

  const prev = useCallback(() => {
    goTo(current === 0 ? slides.length - 1 : current - 1, -1)
  }, [current, goTo])

  const next = useCallback(() => {
    goTo(current === slides.length - 1 ? 0 : current + 1, 1)
  }, [current, goTo])

  // Auto-advance
  useEffect(() => {
    if (paused) return
    timerRef.current = setInterval(() => {
      setCurrent((c) => {
        const n = c === slides.length - 1 ? 0 : c + 1
        setDirection(1)
        return n
      })
    }, AUTO_INTERVAL)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [paused, current])

  const slide = slides[current]

  const slideVariants = {
    enter:  (d: number) => ({ x: d > 0 ? '8%' : '-8%', opacity: 0, scale: 0.96 }),
    center: { x: '0%', opacity: 1, scale: 1 },
    exit:   (d: number) => ({ x: d > 0 ? '-8%' : '8%', opacity: 0, scale: 0.96 }),
  }

  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      aria-label={`Burger-Slider: ${slide.name}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* ── Animated gradient background ── */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`bg-${slide.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0 z-0"
          style={{
            background: `linear-gradient(to right, ${slide.gradientFrom}, ${slide.gradientMid} 45%, ${slide.gradientTo})`,
          }}
          aria-hidden="true"
        />
      </AnimatePresence>

      {/* ── Decorative circles (like Ancora theme) ── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
        <div className="absolute -left-28 top-1/4  w-72 h-72 rounded-full border-[44px] border-white/[0.06]" />
        <div className="absolute -left-12 top-1/3  w-44 h-44 rounded-full border-[22px] border-white/[0.05]" />
        <div className="absolute -right-20 bottom-1/4 w-64 h-64 rounded-full border-[36px] border-white/[0.06]" />
        <div className="absolute  right-20 top-1/4  w-24 h-24 rounded-full border-[12px] border-white/[0.07]" />
        <div className="absolute left-1/3 top-14   w-4  h-4  bg-white/10 rounded-full" />
        <div className="absolute right-1/4 bottom-28 w-3 h-3 bg-white/10 rounded-full" />
        <div className="absolute left-20 bottom-24  w-2.5 h-2.5 bg-white/10 rounded-full" />
        <div className="absolute right-1/3 top-20   w-2  h-2  bg-white/10 rounded-full" />
      </div>

      {/* ── Watermark text ── */}
      <div
        className="absolute inset-0 z-[1] flex flex-col items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`wm-${slide.id}`}
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center leading-none"
          >
            {slide.watermark.map((word, i) => (
              <span
                key={i}
                className="font-heading font-black text-white/[0.09] uppercase whitespace-nowrap tracking-widest"
                style={{ fontSize: 'clamp(52px, 13vw, 175px)' }}
              >
                {word}
              </span>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center pt-24 pb-36 px-6">

        {/* Price */}
        <AnimatePresence mode="wait">
          <motion.p
            key={`price-${slide.id}`}
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="text-white font-heading font-black text-3xl sm:text-4xl mb-3 drop-shadow"
          >
            {slide.price}
          </motion.p>
        </AnimatePresence>

        {/* Scroll-mouse indicator */}
        <div className="mb-5" aria-hidden="true">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2 mx-auto">
            <motion.div
              animate={{ y: [0, 10, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-2.5 bg-white/80 rounded-full"
            />
          </div>
        </div>

        {/* Burger image — local PNG from /public */}
        <div className="relative flex items-center justify-center w-full max-w-xl mx-auto">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`img-${slide.id}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.55, ease: EASE }}
              className="relative w-full flex justify-center"
            >
              <motion.img
                src={slide.image}
                alt={slide.name}
                className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 lg:w-[430px] lg:h-[430px] object-contain"
                style={{ filter: 'drop-shadow(0 24px 50px rgba(0,0,0,0.45))' }}
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                loading="eager"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Burger name */}
        <AnimatePresence mode="wait">
          <motion.h2
            key={`name-${slide.id}`}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -22 }}
            transition={{ duration: 0.45, ease: EASE, delay: 0.08 }}
            className="mt-7 text-white font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-center drop-shadow-lg tracking-tight"
          >
            {slide.name}
          </motion.h2>
        </AnimatePresence>

        {/* Dots / slide indicators */}
        <div className="flex items-center gap-2 mt-7" role="tablist" aria-label="Burger-Auswahl">
          {slides.map((s, i) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={i === current}
              aria-label={`Zu ${s.name} wechseln`}
              onClick={() => goTo(i, i > current ? 1 : -1)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                i === current
                  ? 'w-8 bg-white'
                  : 'w-2 bg-white/35 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        {/* Auto-progress bar */}
        {!paused && (
          <motion.div
            key={`bar-${slide.id}`}
            className="mt-3 h-0.5 bg-white/20 rounded-full overflow-hidden w-24"
            aria-hidden="true"
          >
            <motion.div
              className="h-full bg-white/70 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: AUTO_INTERVAL / 1000, ease: 'linear' }}
            />
          </motion.div>
        )}
      </div>

      {/* ── Arrow navigation ── */}
      <button
        onClick={prev}
        aria-label="Vorheriger Burger"
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border-2 border-white/40 text-white/80 flex items-center justify-center hover:border-white hover:text-white hover:bg-white/10 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white backdrop-blur-sm"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={next}
        aria-label="Nächster Burger"
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border-2 border-white/40 text-white/80 flex items-center justify-center hover:border-white hover:text-white hover:bg-white/10 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white backdrop-blur-sm"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* ── Wave — Übergang zu Creme ── */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 110"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,55 C200,110 400,10 600,55 C800,100 1000,15 1200,55 C1320,80 1400,45 1440,55 L1440,110 L0,110 Z"
            fill="#F5EDD6"
          />
        </svg>
      </div>
    </section>
  )
}
