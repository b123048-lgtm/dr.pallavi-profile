import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HelpCircle, ChevronDown, Video, MessageCircle } from 'lucide-react'
import { CONSULT_QA } from '../data/doctorData'

export default function ConsultQA({ onBookClick }) {
  const [openId, setOpenId] = useState(CONSULT_QA[0].id)

  return (
    <section id="qa" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky CTA Card */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-teal-700 mb-3">
                <HelpCircle className="w-3.5 h-3.5" />
                Consult Q&amp;A &amp; Patient FAQs
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight">
                Answers Before You{' '}
                <span className="italic text-teal-700">Step Into the Clinic</span>
              </h2>
              <p className="text-slate-600 mt-4 leading-relaxed">
                Have a specific toothache, crown, or implant concern? Explore common patient
                questions from Dr. Pallavi Mittal&apos;s Practo profile or schedule a quick video
                consultation.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-teal-50 to-emerald-50/70 border border-teal-200/80 p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-teal-700 text-white flex items-center justify-center">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Need Quick Advice?</p>
                  <p className="text-xs text-slate-600">
                    Online Video Consult available via Practo
                  </p>
                </div>
              </div>

              <button
                onClick={() => onBookClick({ mode: 'video' })}
                className="w-full py-3.5 px-5 rounded-2xl bg-slate-900 hover:bg-teal-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                Ask Dr. Mittal / Book Video Consult
              </button>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 space-y-3.5">
            {CONSULT_QA.map((item) => {
              const isOpen = openId === item.id
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? 'bg-slate-50/90 border-teal-300 shadow-sm'
                      : 'bg-white border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-semibold text-slate-900 text-sm sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-teal-700 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-0 text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 mt-1 pt-4">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

