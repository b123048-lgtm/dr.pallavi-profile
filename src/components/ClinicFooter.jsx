import { motion } from 'framer-motion'
import {
  MapPin,
  Clock,
  IndianRupee,
  Navigation,
  ExternalLink,
  Calendar,
  ShieldCheck,
} from 'lucide-react'
import { DOCTOR_PROFILE } from '../data/doctorData'

export default function ClinicFooter({ onBookClick }) {
  const { clinic } = DOCTOR_PROFILE
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${clinic.coordinates.lat},${clinic.coordinates.lng}`
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    clinic.coordinates.lng - 0.008
  }%2C${clinic.coordinates.lat - 0.006}%2C${clinic.coordinates.lng + 0.008}%2C${
    clinic.coordinates.lat + 0.006
  }&layer=mapnik&marker=${clinic.coordinates.lat}%2C${clinic.coordinates.lng}`

  return (
    <footer id="location" className="bg-slate-950 text-white pt-20 pb-10 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-stretch mb-16">
          {/* Left Clinic Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6 rounded-3xl bg-slate-900/90 border border-slate-800 p-7 sm:p-9 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-teal-400">
                <MapPin className="w-3.5 h-3.5" />
                Visit Our Clinic
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
                {clinic.name}
              </h2>

              <div className="space-y-4 pt-2 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Clinic Address</p>
                    <p className="text-slate-300 mt-0.5">{clinic.fullAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Consultation Timings</p>
                    <p className="text-slate-300 mt-0.5">
                      Doctor Hours: {clinic.doctorTimings}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Clinic Open: {clinic.clinicTimings} (Sunday Closed)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <IndianRupee className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Consultation Fee</p>
                    <p className="text-slate-300 mt-0.5">
                      ₹{DOCTOR_PROFILE.consultationFee} In-Clinic Visit • Online Video Consult
                      Available
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onBookClick()}
                className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </button>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-colors"
              >
                <Navigation className="w-4 h-4 text-teal-400" />
                Get Directions
              </a>
            </div>
          </motion.div>

          {/* Right Interactive Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6 rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 min-h-[340px] relative"
          >
            <iframe
              title="Holistic ENT & Dental Superspeciality Clinic Lake Town Map"
              src={osmEmbedUrl}
              className="w-full h-full min-h-[340px] border-0 grayscale-[20%] contrast-105"
              loading="lazy"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-slate-950/90 backdrop-blur-md border border-slate-700/80 rounded-2xl px-4 py-3 text-xs flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-white">Lake Town, Block B, Kolkata</p>
                <p className="text-slate-400">Sananda Apartment, 1st Floor</p>
              </div>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-teal-400 hover:text-teal-300 font-semibold inline-flex items-center gap-1 shrink-0"
              >
                Open Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/80 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-400" />
            <span>
              Dr. Pallavi Mittal (BDS, MSDC Reg. A18506) • Holistic ENT &amp; Dental
              Superspeciality Clinic
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={DOCTOR_PROFILE.practoUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-teal-300 transition-colors inline-flex items-center gap-1"
            >
              Verified Practo Profile <ExternalLink className="w-3 h-3" />
            </a>
            <span>© {new Date().getFullYear()} All Rights Reserved</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

