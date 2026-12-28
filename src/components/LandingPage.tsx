import { motion } from 'framer-motion'
import { ArrowRight, ClipboardList, MessageSquareText } from 'lucide-react'

interface Props {
  onStart: () => void
}

export default function LandingPage({ onStart }: Props) {
  return (
    <div className="text-center">
      {/* Logo with idle animation */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="inline-block mb-6"
      >
        <img
          src="/ec-logo.png"
          alt="English Club Logo"
          className="w-32 h-32 rounded-full shadow-lg mx-auto"
        />
      </motion.div>

      {/* Decorative floating icons */}
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [0, 3, -3, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-4 top-20 text-ec-navy-light opacity-40"
      >
        <MessageSquareText className="w-6 h-6" />
      </motion.div>
      <motion.div
        animate={{ y: [0, -5, 0], rotate: [0, -3, 3, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-4 top-24 text-ec-red opacity-30"
      >
        <ClipboardList className="w-6 h-6" />
      </motion.div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-ec-navy mb-3">
        English Club
      </h1>
      <p className="text-lg text-gray-500 mb-8">
        Kuisioner Evaluasi Pertemuan
      </p>

      {/* Info card */}
      <div className="bg-white rounded-xl shadow-md p-6 text-left mb-8">
        <h3 className="font-semibold text-ec-navy text-lg mb-3">
          Tentang Kuisioner Ini
        </h3>
        <p className="text-gray-600 leading-relaxed mb-3">
          Hai! Terima kasih sudah bergabung di English Club. Kuisioner ini
          bertujuan untuk mengevaluasi konten pertemuan yang sudah
          dilaksanakan, supaya pertemuan berikutnya bisa lebih seru,
          bermanfaat, dan sesuai kebutuhan kamu.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Butuh sekitar 5-10 menit untuk menyelesaikannya. Semua jawaban
          bersifat anonim dan hanya digunakan untuk perbaikan konten
          internal.
        </p>
      </div>

      {/* CTA */}
      <motion.button
        onClick={onStart}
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
