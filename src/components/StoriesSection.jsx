import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ThumbsUp,
  Quote,
  Star,
  ExternalLink,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'
import {
  DOCTOR_PROFILE,
  PATIENT_REVIEWS,
  PATIENT_TOPIC_COUNTS,
} from '../data/doctorData'

const REVIEW_FILTERS = [
  'All Stories',
  'Care & Clarity',
  'Implants & Dentures',
  'Root Canal (RCT)',
  'Smile & Crowns',
]

export default function StoriesSection() {
  const [activeFilter, setActiveFilter] = useState('All Stories')

  const filteredReviews =
    activeFilter === 'All Stories'
      ? PATIENT_REVIEWS
      : PATIENT_REVIEWS.filter((r) => r.category === activeFilter)

  return (
    <section id="stories" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Summary Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-[2rem] bg-gradient-to-br from-teal-900 via-teal-950 to-slate-950 text-white p-8 sm:p-10 lg:p-12 mb-12 shadow-2xl shadow-teal-950/20 relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 w-72 h-72 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-8 items-center relative">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-bold uppercase tracking-wider">
                <ThumbsUp className="w-3.5 h-3.5" />
                Verified Patient Stories ({DOCTOR_PROFILE.totalResponses})
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
                <span className="text-emerald-300">{DOCTOR_PROFILE.recommendationPercent}%</span>{' '}
                of Patients Recommend Dr. Pallavi Mittal
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                <strong>{DOCTOR_PROFILE.recommendedCount}</strong> out of{' '}
                <strong>{DOCTOR_PROFILE.totalResponses}</strong> verified patients on Practo
                recommended her care, including {DOCTOR_PROFILE.writtenStoriesCount} detailed
                written patient stories.
              </p>

              <a
                href="https://www.practo.com/kolkata/doctor/dr-pallavi-mittal-dentist/recommended"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal-300 hover:text-white transition-colors pt-1"
              >
                Read all {DOCTOR_PROFILE.totalResponses} verified stories on Practo
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Topic Breakdown Pills */}
            <div className="lg:col-span-7 bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/10">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-200 mb-4 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                Most Praised Treatments by Patients
              </p>
              <div className="flex flex-wrap gap-2.5">
                {PATIENT_TOPIC_COUNTS.map((topic) => (
                  <div
                    key={topic.label}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/10 text-xs sm:text-sm font-medium text-white"
                  >
                    <span>{topic.label}</span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-400/20 text-emerald-200 font-bold text-xs">
                      {topic.count}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <strong className="text-white">5.0 / 5.0</strong> Clinic Appointment Experience
                </span>
                <span>2,025+ Clinic Recommendations in Lake Town</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {REVIEW_FILTERS.map((f) => {
              const active = activeFilter === f
              return (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`relative shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 bg-slate-100 hover:bg-slate-200/70'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="reviewFilterPill"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }}
                      className="absolute inset-0 rounded-full bg-teal-700"
                    />
                  )}
                  <span className="relative z-10">{f}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Review Cards Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredReviews.map((review) => (
              <motion.article
                layout
                key={review.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl bg-slate-50/80 hover:bg-white p-6 sm:p-7 border border-slate-200/80 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-900/5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/70 text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Recommends Doctor
                    </span>
                    <Quote className="w-6 h-6 text-teal-200" />
                  </div>

                  <p className="text-slate-700 text-sm sm:text-[15px] leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-200/70">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">
                        {review.patientName}
                      </p>
                      <p className="text-xs text-teal-700 font-medium mt-0.5">
                        {review.treatment}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-slate-400">
                      {review.date}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

