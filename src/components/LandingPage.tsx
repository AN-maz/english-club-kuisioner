import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface Props {
  onStart: () => void
}

export default function LandingPage({ onStart }: Props) {
  return (
    <div className="relative text-center">
      {/* Logo (small, top) */}
      <motion.img
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        src="/ec-logo.png"
        alt="English Club"
        className="w-16 h-16 rounded-full mx-auto mb-4"
      />

      {/* Mascot with idle animation */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 1.5, -1.5, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="inline-block mb-2"
      >
        <img
          src="/maskot/cewe.png"
          alt="English Club Mascot"
          className="w-40 h-40 object-contain mx-auto drop-shadow-lg"
        />
      </motion.div>

      {/* Decorative floating icons */}
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-6 top-32 text-ec-navy opacity-30"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.567 5.567 0 01-.973-.943c-.25-.319-.473-.668-.67.732.67 5.972 0 0-.669.67-.67.319-.337A9.764 9.764 0 013.75 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
        </svg>
      </motion.div>
      <motion.div
        animate={{ y: [0, -5, 0], rotate: [0, -4, 4, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-8 top-36 text-ec-red opacity-25"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.35 3.837c-.664-1.695-8.584-.727-8.584 5.27 0 5.6 8.584 10.09 8.584 10.09s8.584-4.49 8.584-10.09c0-6-7.92-6.969-8.584-5.27z" />
        </svg>
      </motion.div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-ec-navy mt-4 mb-2">
        English Club
      </h1>
      <p className="text-base text-gray-500 mb-8">
        Kuisioner Evaluasi Pertemuan
      </p>

      {/* Info card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="bg-white rounded-xl shadow-md p-6 text-left mb-8"
      >
        <h3 className="font-semibold text-ec-navy text-lg mb-3">
          Tentang Kuisioner Ini
        </h3>
        <p className="text-gray-600 leading-relaxed mb-3">
          Halo! Terima kasih sudah ikut pertemuan English Club. Kuisioner
          ini membantu kami mengevaluasi konten yang sudah disampaikan,
          supaya pertemuan ke depannya lebih seru, lebih relevan, dan
          lebih sesuai kebutuhan kamu.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Estimasi 3-5 menit. Jawaban kamu membantu kami memperbaiki
          kualitas kegiatan, jadi nggak ada yang perlu dikhawatirkan.
        </p>
      </motion.div>

      {/* CTA */}
      <motion.button
        onClick={onStart}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex items-center gap-2 px-8 py-4 bg-ec-navy text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
      >
        Mulai Isi
        <ArrowRight className="w-5 h-5" />
      </motion.button>
    </div>
  )
}
