import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Calendar,
  Clock,
  Video,
  Building2,
  CheckCircle2,
  ExternalLink,
  User,
  Phone,
} from 'lucide-react'
import { DOCTOR_PROFILE, TREATMENTS } from '../data/doctorData'

const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '01:00 PM',
  '04:00 PM',
  '05:30 PM',
  '06:30 PM',
]

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function BookingModal({ isOpen, onClose, initialOptions = {} }) {
  const [mode, setMode] = useState('clinic')
  const [treatment, setTreatment] = useState('Dental Consultation')
  const [selectedDay, setSelectedDay] = useState('Mon')
  const [selectedSlot, setSelectedSlot] = useState('11:30 AM')
  const [patientName, setPatientName] = useState('')
  const [patientPhone, setPatientPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setMode(initialOptions.mode || 'clinic')
      setTreatment(initialOptions.treatment || 'Dental Consultation')
      setSubmitted(false)
    }
  }, [isOpen, initialOptions])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', damping: 24, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-8"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 to-teal-900 px-6 py-5 text-white flex items-center justify-between">
              <div>
                <p className="font-serif text-xl font-semibold">
                  Book with {DOCTOR_PROFILE.name}
                </p>
                <p className="text-xs text-teal-200 mt-0.5">
                  {DOCTOR_PROFILE.clinic.shortName}, Lake Town • Fee ₹
                  {DOCTOR_PROFILE.consultationFee}
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                aria-label="Close booking dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                {/* Visit Type Switch */}
                <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-100">
                  <button
                    type="button"
                    onClick={() => setMode('clinic')}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      mode === 'clinic'
                        ? 'bg-white text-teal-800 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                    In-Clinic Visit (₹600)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('video')}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      mode === 'video'
                        ? 'bg-white text-teal-800 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    <Video className="w-4 h-4" />
                    Video Consult
                  </button>
                </div>

                {/* Treatment Select */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Treatment / Concern
                  </label>
                  <select
                    value={treatment}
                    onChange={(e) => setTreatment(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
                  >
                    <option value="Dental Consultation">
                      General Dental Consultation
                    </option>
                    {TREATMENTS.map((t) => (
                      <option key={t.name} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Day & Time Slot */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Preferred Day (Mon – Sat)
                  </label>
                  <div className="grid grid-cols-6 gap-1.5">
                    {DAYS.map((d) => (
                      <button
                        type="button"
                        key={d}
                        onClick={() => setSelectedDay(d)}
                        className={`py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          selectedDay === d
                            ? 'bg-teal-700 text-white border-teal-700'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>

                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 pt-1">
                    Preferred Time Slot
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2 px-2 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                          selectedSlot === slot
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300'
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Patient Info */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Your Full Name"
                      className="w-full pl-10 pr-3 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-teal-500"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="10-digit Mobile Number"
                      className="w-full pl-10 pr-3 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-teal-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-teal-700 to-emerald-600 text-white font-semibold text-sm shadow-lg shadow-teal-700/25 hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  Request Appointment Slot
                </button>

                <div className="text-center">
                  <a
                    href={DOCTOR_PROFILE.practoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-teal-700"
                  >
                    Or book directly via Practo Instant Booking
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </form>
            ) : (
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-slate-900">
                  Appointment Request Received!
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thank you, <strong>{patientName}</strong>. Your{' '}
                  <strong>
                    {mode === 'clinic' ? 'In-Clinic Visit' : 'Online Video Consultation'}
                  </strong>{' '}
                  request for <strong>{treatment}</strong> on{' '}
                  <strong>
                    {selectedDay} at {selectedSlot}
                  </strong>{' '}
                  has been noted. Our desk will confirm on <strong>{patientPhone}</strong>.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={DOCTOR_PROFILE.practoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-700 text-white text-sm font-semibold"
                  >
                    Confirm Live Slot on Practo
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    onClick={onClose}
                    className="px-5 py-3 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

