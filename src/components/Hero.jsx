import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Award,
  Calendar,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  ThumbsUp,
  Video,
  ArrowRight,
} from 'lucide-react'
import { DOCTOR_PROFILE } from '../data/doctorData'

function AnimatedCounter({ value, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1200
    const stepTime = 20
    const steps = duration / stepTime
    const increment = value / steps
    const timer = setInterval(() => {
      start += increment
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, stepTime)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <span ref={ref}>
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  )
}

const MARQUEE_ITEMS = [
  '99% Patient Recommended (848/856)',
  '18+ Years Clinical Experience',
  'Gold Medalist — Nashik University',
  'Fellowship in Implantology',
  'FAGE — Manipal University',
  'Symbiosis PGDHHM & PGDMLS',
  'Indian Dental Association Member',
  'MSDC Verified Reg. A18506',
  '5.0 / 5.0 Clinic Appointment Score',
]

export default function Hero({ onBookClick }) {
  return (
    <section className="relative pt-24 pb-10 lg:pt-32 lg:pb-16 overflow-hidden hero-mesh clinical-grid">
      {/* Subtle Ambient Floating Blobs */}
      <motion.div
        animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-teal-400/15 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -12, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-10 -left-24 w-80 h-80 rounded-full bg-amber-300/15 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-teal-200/80 shadow-xs text-xs sm:text-sm font-semibold text-teal-800"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Practo Verified Registration</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-600 font-medium">Lake Town, Kolkata</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-3"
            >
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-slate-900 tracking-tight leading-[1.08]">
                Precision Dentistry,{' '}
                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-teal-700 via-emerald-600 to-teal-500">
                  Crafted with Care.
                </span>
              </h1>
              <p className="text-base sm:text-lg font-semibold text-teal-800/90 tracking-wide">
                {DOCTOR_PROFILE.name} &nbsp;|&nbsp; {DOCTOR_PROFILE.credentials} &nbsp;|&nbsp;{' '}
                {DOCTOR_PROFILE.fellowship}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl"
            >
              With <strong className="text-slate-900">18+ years of clinical experience</strong> and a{' '}
              <strong className="text-slate-900">99% patient recommendation</strong> across 856+
              verified patient stories, Dr. Pallavi Mittal delivers gentle single-sitting RCTs,
              lifelike dental implants, full-ceramic smile design, and holistic oral care at{' '}
              <span className="text-slate-800 font-medium">
                Holistic ENT & Dental Superspeciality Clinic
              </span>
              .
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onBookClick()}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-teal-700 to-emerald-600 text-white font-semibold shadow-xl shadow-teal-700/25 hover:shadow-teal-700/35 transition-all cursor-pointer"
              >
                <Calendar className="w-5 h-5 text-teal-100" />
                <span>Book Appointment — ₹600</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onBookClick({ mode: 'video' })}
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-semibold border border-slate-200/90 shadow-sm transition-all cursor-pointer"
              >
                <Video className="w-5 h-5 text-teal-600" />
                <span>Online Video Consult</span>
              </motion.button>
            </motion.div>

            {/* Animated Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4"
            >
              <div className="p-4 rounded-2xl bg-white/85 backdrop-blur-md border border-slate-200/70 shadow-xs">
                <div className="flex items-center gap-1.5 text-teal-700 font-bold text-2xl sm:text-3xl">
                  <AnimatedCounter value={99} suffix="%" />
                </div>
                <p className="text-xs font-medium text-slate-500 mt-1">
                  Recommended (848/856)
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/85 backdrop-blur-md border border-slate-200/70 shadow-xs">
                <div className="text-slate-900 font-bold text-2xl sm:text-3xl">
                  <AnimatedCounter value={18} suffix="+" />
                </div>
                <p className="text-xs font-medium text-slate-500 mt-1">
                  Years Experience
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/85 backdrop-blur-md border border-slate-200/70 shadow-xs">
                <div className="flex items-center gap-1 text-amber-600 font-bold text-2xl sm:text-3xl">
                  <span>5.0</span>
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                </div>
                <p className="text-xs font-medium text-slate-500 mt-1">
                  Clinic Experience
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/85 backdrop-blur-md border border-slate-200/70 shadow-xs">
                <div className="text-slate-900 font-bold text-2xl sm:text-3xl">
                  <AnimatedCounter value={2025} suffix="+" />
                </div>
                <p className="text-xs font-medium text-slate-500 mt-1">
                  Clinic Recommendations
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Doctor Visual Showcase */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="relative w-full max-w-md"
            >
              {/* Decorative Back Glow Card */}
              <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-teal-500/20 via-emerald-400/15 to-amber-300/20 blur-xl" />

              {/* Main Framed Portrait */}
              <div className="relative rounded-[2rem] bg-white p-3 shadow-2xl shadow-slate-900/10 border border-slate-100">
                <div className="relative overflow-hidden rounded-[1.5rem] aspect-[4/4.4] bg-slate-100">
                  <img
                    src={DOCTOR_PROFILE.portraitPrimary}
                    alt="Dr. Pallavi Mittal - Dentist in Lake Town, Kolkata"
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Bottom Gradient Info Overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-900/55 to-transparent p-5 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-serif text-xl font-semibold">Dr. Pallavi Mittal</p>
                        <p className="text-xs text-teal-200 font-medium">
                          BDS • Implantology • PGDHHM • PGDMLS
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/25 border border-emerald-400/40 text-[11px] font-semibold text-emerald-100 backdrop-blur-md">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                        Verified
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Clinic Meta Bar */}
                <div className="mt-3 px-2 py-1.5 flex items-center justify-between text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-teal-600" />
                    Lake Town, Kolkata
                  </span>
                  <span className="font-semibold text-teal-700">Mon–Sat • 10 AM – 7 PM</span>
                </div>
              </div>

              {/* Floating Card 1: Top Left Patient Trust */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-3 absolute -left-8 top-10 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl shadow-slate-900/10 border border-slate-100"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                  <ThumbsUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">99% Happy Patients</p>
                  <p className="text-[11px] text-slate-500">856 Verified Stories</p>
                </div>
              </motion.div>

              {/* Floating Card 2: Bottom Right Award */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-3 absolute -right-6 bottom-20 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl shadow-slate-900/10 border border-amber-100"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Gold Medalist</p>
                  <p className="text-[11px] text-slate-500">Nashik University</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Infinite Credential Marquee */}
      <div className="mt-14 border-y border-slate-200/70 bg-white/75 backdrop-blur-sm py-3.5 overflow-hidden">
        <div className="animate-marquee gap-8 items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-slate-700 whitespace-nowrap px-4"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

