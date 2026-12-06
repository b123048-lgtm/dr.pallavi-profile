import { useState } from 'react'
import { Calendar } from 'lucide-react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DoctorInfo from './components/DoctorInfo'
import TreatmentsSection from './components/TreatmentsSection'
import StoriesSection from './components/StoriesSection'
import ClinicGallery from './components/ClinicGallery'
import ConsultQA from './components/ConsultQA'
import ClinicFooter from './components/ClinicFooter'
import BookingModal from './components/BookingModal'

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingOptions, setBookingOptions] = useState({})

  const openBooking = (opts = {}) => {
    setBookingOptions(opts)
    setBookingOpen(true)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onBookClick={openBooking} />

      <main className="flex-1">
        <Hero onBookClick={openBooking} />
        <DoctorInfo />
        <TreatmentsSection
          onBookTreatment={(treatment) => openBooking({ mode: 'clinic', treatment })}
        />
        <StoriesSection />
        <ClinicGallery />
        <ConsultQA onBookClick={openBooking} />
      </main>

      <ClinicFooter onBookClick={openBooking} />

      {/* Mobile Floating Action CTA */}
      <motion.button
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        onClick={() => openBooking()}
        className="sm:hidden fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-teal-700 text-white text-sm font-semibold shadow-2xl shadow-teal-900/40"
      >
        <Calendar className="w-4 h-4" />
        Book Visit • ₹600
      </motion.button>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialOptions={bookingOptions}
      />
    </div>
  )
}

