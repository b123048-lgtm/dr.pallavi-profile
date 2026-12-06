import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import { CLINIC_GALLERY } from '../data/doctorData'

const GALLERY_FILTERS = ['All Photos', 'Operatory & Equipment', 'Reception & Lounge', 'Doctor']

export default function ClinicGallery() {
  const [filter, setFilter] = useState('All Photos')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const items =
    filter === 'All Photos'
      ? CLINIC_GALLERY
      : CLINIC_GALLERY.filter((g) => g.category === filter)

  useEffect(() => {
    const handleKey = (e) => {
      if (lightboxIndex === null) return
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight')
        setLightboxIndex((prev) => (prev + 1) % items.length)
      if (e.key === 'ArrowLeft')
        setLightboxIndex((prev) => (prev - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIndex, items.length])

  return (
    <section
      id="gallery"
      className="py-20 lg:py-28 bg-gradient-to-b from-teal-50/35 via-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-teal-700 mb-3">
              <Camera className="w-3.5 h-3.5" />
              Photos & Clinic Tour
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900">
              Inside{' '}
              <span className="italic text-teal-700">Holistic ENT & Dental Clinic</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {GALLERY_FILTERS.map((cat) => {
              const active = filter === cat
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setFilter(cat)
                    setLightboxIndex(null)
                  }}
                  className={`relative shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 bg-white border border-slate-200 hover:border-teal-300'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="galleryCatPill"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }}
                      className="absolute inset-0 rounded-full bg-slate-900"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Bento Gallery Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence>
            {items.map((photo, idx) => (
              <motion.div
                layout
                key={photo.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -4 }}
                onClick={() => setLightboxIndex(idx)}
                className={`group relative rounded-3xl overflow-hidden bg-slate-200 cursor-pointer shadow-sm hover:shadow-xl transition-all ${
                  idx === 0 && filter === 'All Photos' ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-500/30 border border-teal-300/40 text-teal-100 mb-2">
                    {photo.category}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-slate-200 mt-1 line-clamp-1">
                    {photo.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && items[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              aria-label="Close Gallery"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation()
                setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)
              }}
              className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              key={items[lightboxIndex].id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full space-y-3"
            >
              <img
                src={items[lightboxIndex].src}
                alt={items[lightboxIndex].title}
                className="w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl"
              />
              <div className="text-center text-white">
                <p className="font-serif text-xl font-semibold">
                  {items[lightboxIndex].title}
                </p>
                <p className="text-sm text-slate-300 mt-1">
                  {items[lightboxIndex].caption}
                </p>
              </div>
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation()
                setLightboxIndex((lightboxIndex + 1) % items.length)
              }}
              className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

