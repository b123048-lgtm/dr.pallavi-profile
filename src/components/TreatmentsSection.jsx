import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Sparkles,
  ArrowUpRight,
  Stethoscope,
  MessageSquareHeart,
} from 'lucide-react'
import { TREATMENTS } from '../data/doctorData'

const CATEGORIES = [
  'All',
  'Cosmetic & Smile',
  'Implants & Dentures',
  'Restorative & RCT',
  'Laser & Surgery',
]

export default function TreatmentsSection({ onBookTreatment }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [showAll, setShowAll] = useState(false)

  const filtered = useMemo(() => {
    return TREATMENTS.filter((t) => {
      const catMatch = selectedCategory === 'All' || t.category === selectedCategory
      const queryMatch =
        t.name.toLowerCase().includes(query.toLowerCase()) ||
        t.description.toLowerCase().includes(query.toLowerCase())
      return catMatch && queryMatch
    })
  }, [selectedCategory, query])

  const visibleList = showAll || selectedCategory !== 'All' || query ? filtered : filtered.slice(0, 9)

  return (
    <section
      id="treatments"
      className="py-20 lg:py-28 bg-gradient-to-b from-slate-50 via-white to-teal-50/30 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-teal-700 mb-3">
              <Stethoscope className="w-3.5 h-3.5" />
              Surgeries & Treatments ({TREATMENTS.length})
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900">
              Complete Dental Care Under{' '}
              <span className="italic text-teal-700">One Roof</span>
            </h2>
          </motion.div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search RCT, Implants, Smile..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 shadow-xs"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat
            const count =
              cat === 'All'
                ? TREATMENTS.length
                : TREATMENTS.filter((t) => t.category === cat).length
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative shrink-0 px-4 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-slate-600 bg-white border border-slate-200 hover:border-teal-300'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="treatmentCatPill"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }}
                    className="absolute inset-0 rounded-full bg-slate-900"
                  />
                )}
                <span className="relative z-10">
                  {cat} <span className="opacity-70 text-xs">({count})</span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Treatments Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence>
            {visibleList.map((item) => (
              <motion.div
                layout
                key={item.name}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -4 }}
                className="group rounded-3xl bg-white p-6 border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-teal-900/5 hover:border-teal-300/70 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 text-[11px] font-semibold">
                      {item.category}
                    </span>
                    {item.storiesCount > 0 && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-[11px] font-semibold border border-amber-200/60">
                        <MessageSquareHeart className="w-3 h-3" />
                        {item.storiesCount} {item.storiesCount === 1 ? 'story' : 'stories'}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-slate-900 group-hover:text-teal-800 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400 inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-teal-500" />
                    Tailored Care Plan
                  </span>
                  <button
                    onClick={() => onBookTreatment(item.name)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-900 cursor-pointer"
                  >
                    Consult Now
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Show All Toggle */}
        {selectedCategory === 'All' && !query && filtered.length > 9 && (
          <div className="mt-10 text-center">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowAll(!showAll)}
              className="px-7 py-3.5 rounded-full bg-white border border-slate-300 hover:border-teal-500 text-slate-800 text-sm font-semibold shadow-xs cursor-pointer"
            >
              {showAll
                ? 'Show Featured Treatments'
                : `View All ${TREATMENTS.length} Treatments & Procedures`}
            </motion.button>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            No matching procedures found for &ldquo;{query}&rdquo;. Try searching &ldquo;Implant&rdquo; or &ldquo;RCT&rdquo;.
          </div>
        )}
      </div>
    </section>
  )
}

