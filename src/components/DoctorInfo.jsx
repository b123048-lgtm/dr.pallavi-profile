import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Award,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
  UserCheck,
  Building2,
} from 'lucide-react'
import { CREDENTIALS_INFO, DOCTOR_PROFILE } from '../data/doctorData'

const TABS = [
  { id: 'overview', label: 'Doctor Profile', icon: UserCheck },
  { id: 'education', label: 'Education & Fellowships', icon: GraduationCap },
  { id: 'awards', label: 'Awards & Honors', icon: Award },
  { id: 'experience', label: 'Clinical Journey', icon: Briefcase },
]

export default function DoctorInfo() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-teal-700 mb-3">
            Verified Medical Info
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 leading-tight">
            Academic Excellence Meets{' '}
            <span className="italic text-teal-700">18 Years of Gentle Practice</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Registration & Trust Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 text-white p-7 sm:p-8 shadow-2xl shadow-slate-900/15 relative overflow-hidden"
          >
            <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-teal-500/15 blur-2xl" />
            <div className="relative space-y-6">
              <div className="flex items-center gap-4">
                <img
                  src={DOCTOR_PROFILE.portraitSecondary}
                  alt={DOCTOR_PROFILE.name}
                  className="w-18 h-18 rounded-2xl object-cover border-2 border-teal-400/50 shadow-md"
                />
                <div>
                  <h3 className="font-serif text-2xl font-semibold">{DOCTOR_PROFILE.name}</h3>
                  <p className="text-sm text-teal-300 font-medium">{DOCTOR_PROFILE.credentials}</p>
                  <p className="text-xs text-slate-300 mt-0.5">{DOCTOR_PROFILE.fellowship}</p>
                </div>
              </div>

              <div className="h-px bg-white/10" />

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Verified Dental Registration</p>
                    <p className="text-slate-300 text-xs mt-0.5">
                      Reg. No. <span className="font-mono text-teal-300">{DOCTOR_PROFILE.registration.number}</span> •{' '}
                      {DOCTOR_PROFILE.registration.council} ({DOCTOR_PROFILE.registration.year})
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Professional Membership</p>
                    <p className="text-slate-300 text-xs mt-0.5">
                      {DOCTOR_PROFILE.membership}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Primary Practice</p>
                    <p className="text-slate-300 text-xs mt-0.5">
                      {DOCTOR_PROFILE.clinic.name}, Lake Town, Kolkata
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/10 p-3.5 backdrop-blur-sm">
                  <p className="text-xs text-slate-300">Consultation Fee</p>
                  <p className="text-xl font-bold text-white mt-0.5">
                    ₹{DOCTOR_PROFILE.consultationFee}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3.5 backdrop-blur-sm">
                  <p className="text-xs text-slate-300">Specializations</p>
                  <p className="text-sm font-semibold text-teal-200 mt-1">
                    Dentist & Implantologist
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Tabs */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap gap-2 mb-6 p-1.5 rounded-2xl bg-slate-100/90 border border-slate-200/70">
              {TABS.map((tab) => {
                const Icon = tab.icon
                const active = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      active ? 'text-teal-900' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="aboutTabPill"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }}
                        className="absolute inset-0 bg-white rounded-xl shadow-sm border border-slate-200/60"
                      />
                    )}
                    <Icon className="w-4 h-4 relative z-10 text-teal-600" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="rounded-3xl bg-slate-50/70 border border-slate-200/80 p-6 sm:p-8 min-h-[340px]">
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <h3 className="font-serif text-2xl font-semibold text-slate-900">
                      About Dr. Pallavi Mittal
                    </h3>
                    <p className="text-slate-600 leading-relaxed">{DOCTOR_PROFILE.bio}</p>
                    <p className="text-slate-600 leading-relaxed">{DOCTOR_PROFILE.bioExtended}</p>
                    <div className="pt-2 flex flex-wrap gap-2">
                      {[
                        'Cost-Conscious Treatment Planning',
                        'Single-Sitting RCT',
                        'Full-Ceramic Smile Design',
                        'Implant Rehabilitation',
                        'Sterile Clinical Hygiene',
                      ].map((pill) => (
                        <span
                          key={pill}
                          className="px-3.5 py-1.5 rounded-full bg-white border border-teal-200/80 text-xs font-semibold text-teal-800 shadow-2xs"
                        >
                          ✓ {pill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'education' && (
                  <motion.div
                    key="education"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <h3 className="font-serif text-2xl font-semibold text-slate-900 mb-4">
                      Academic Qualifications & Fellowships
                    </h3>
                    {CREDENTIALS_INFO.education.map((edu, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-white border border-slate-200/80 flex items-start justify-between gap-4 shadow-2xs"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-slate-900">{edu.degree}</p>
                            {edu.verified && (
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                Verified
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate-600 mt-1">{edu.institution}</p>
                        </div>
                        <span className="shrink-0 text-xs font-bold px-3 py-1 rounded-full bg-teal-50 text-teal-800">
                          {edu.year}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'awards' && (
                  <motion.div
                    key="awards"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <h3 className="font-serif text-2xl font-semibold text-slate-900 mb-4">
                      Awards & Recognitions
                    </h3>
                    {CREDENTIALS_INFO.awards.map((award, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-2xl bg-gradient-to-r from-amber-50/80 to-white border border-amber-200/70 flex items-center gap-4"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                          <Award className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold text-slate-900 text-lg">{award.title}</p>
                            <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800">
                              {award.year}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 mt-1">{award.detail}</p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'experience' && (
                  <motion.div
                    key="experience"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <h3 className="font-serif text-2xl font-semibold text-slate-900">
                      18 Years of Clinical Experience
                    </h3>
                    <div className="relative pl-6 border-l-2 border-teal-200 space-y-6">
                      {CREDENTIALS_INFO.experience.map((exp, idx) => (
                        <div key={idx} className="relative">
                          <span
                            className={`absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full border-2 border-white ${
                              exp.highlight ? 'bg-teal-600 ring-4 ring-teal-100' : 'bg-slate-400'
                            }`}
                          />
                          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="font-semibold text-slate-900">{exp.role}</p>
                              <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
                                {exp.period}
                              </span>
                            </div>
                            <p className="text-sm text-slate-600 mt-1">{exp.organization}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

