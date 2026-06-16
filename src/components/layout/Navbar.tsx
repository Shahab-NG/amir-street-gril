import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Search, LayoutGrid, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'START',   href: '#',       active: true },
  { label: 'SEITEN',  href: '#',       active: false },
  { label: 'BLOG',    href: '#',       active: false },
  { label: 'SHOP',    href: '#burger', active: false },
  { label: 'KONTAKT', href: '#footer', active: false },
]

export default function Navbar() {
  const [onHero, setOnHero]     = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setOnHero(window.scrollY < window.innerHeight - 120)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const textCls   = onHero ? 'text-white' : 'text-dark'
  const mutedCls  = onHero ? 'text-white/70 hover:text-white' : 'text-gray-600 hover:text-primary'
  const borderCls = onHero ? 'border-white/60' : 'border-primary'
  const logoCls   = onHero ? 'text-white border-white' : 'text-primary border-primary'

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        onHero
          ? 'bg-transparent'
          : 'bg-white shadow-lg border-b border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">

        {/* ── Left: nav links ── */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Hauptnavigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`font-heading font-bold text-xs tracking-[0.18em] transition-colors duration-200 cursor-pointer ${
                link.active
                  ? `${onHero ? 'text-white' : 'text-primary'} border-b-2 pb-0.5 ${borderCls}`
                  : mutedCls
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* ── Center: logo ── */}
        <a href="#" className="flex-shrink-0">
          <div className={`border-2 border-dashed rounded-full px-7 py-2.5 transition-colors duration-300 ${logoCls}`}>
            <span className="font-heading font-black text-sm tracking-[0.3em] uppercase">
              SchnellBiss
            </span>
          </div>
        </a>

        {/* ── Right: icons ── */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            aria-label="Warenkorb"
            className={`relative hidden md:flex items-center p-2 transition-colors cursor-pointer ${mutedCls}`}
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-white text-[10px] font-black rounded-full flex items-center justify-center">
              0
            </span>
          </a>
          <button
            aria-label="Suche"
            className={`hidden md:flex p-2 transition-colors cursor-pointer ${mutedCls}`}
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            aria-label="Menü-Raster"
            className={`hidden md:flex p-2 transition-colors cursor-pointer ${mutedCls}`}
          >
            <LayoutGrid className="w-5 h-5" />
          </button>

          {/* Mobile toggle */}
          <button
            className={`md:hidden p-2 transition-colors cursor-pointer ${mutedCls}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={mobileOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X className="w-5 h-5" />
                </motion.span>
              ) : (
                <motion.span key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Menu className="w-5 h-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`overflow-hidden md:hidden border-t ${onHero ? 'border-white/20 bg-black/30 backdrop-blur-md' : 'border-gray-100 bg-white'}`}
          >
            <nav className="px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`block py-3 px-2 font-heading font-bold text-xs tracking-widest border-b last:border-b-0 transition-colors cursor-pointer ${
                    onHero ? 'text-white border-white/10 hover:text-white/80' : 'text-dark border-gray-100 hover:text-primary'
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
