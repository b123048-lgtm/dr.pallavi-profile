import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { Calendar, Menu, X, ShieldCheck, Sparkles } from 'lucide-react'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Stories (856)', href: '#stories' },
  { label: 'Clinic Tour', href: '#gallery' },
  { label: 'Consult Q&A', href: '#qa' },
  { label: 'Visit Us', href: '#location' },
]

export default function Navbar({ onBookClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl shadow-sm border-b border-slate-200/70'
          : 'bg-transparent'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <motion.div
        className="h-[3px] bg-gradient-to-r from-teal-500 via-emerald-500 to-amber-400 origin-left"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-700 text-white flex items-center justify-center shadow-md shadow-teal-600/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif font-semibold text-lg text-slate-900 tracking-tight">
                Dr. Pallavi Mittal
              </span>
              <ShieldCheck
                className="w-4 h-4 text-teal-600 shrink-0"
                title="Practo Verified Registration"
              />
            </div>
            <p className="text-[11px] font-medium text-slate-500 leading-none">
              Holistic Dental • Lake Town, Kolkata
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/70 backdrop-blur-md px-2 py-1.5 rounded-full border border-slate-200/70 shadow-xs">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-1.5 text-sm font-medium text-slate-600 hover:text-teal-700 rounded-full hover:bg-teal-50/80 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onBookClick()}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900 hover:bg-teal-700 text-white text-sm font-semibold shadow-md shadow-slate-900/15 transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-teal-300" />
            <span>Book Visit</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-white/15 text-teal-100">
              ₹600
            </span>
          </motion.button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-xl bg-white/80 border border-slate-200 text-slate-700 hover:text-teal-700"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-700"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false)
                  onBookClick()
                }}
                className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-teal-700 text-white text-sm font-semibold"
              >
                <Calendar className="w-4 h-4" />
                Book Consultation (₹600)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

