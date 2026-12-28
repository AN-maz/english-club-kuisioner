import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

interface Props {
  onStart: () => void
}

export default function LandingPage({ onStart }: Props) {
  return (
    <div className="relative">
      {/* Mascot with idle animation */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 1.5, -1.5, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="inline-block mb-4"
      >
        <img
          src="/maskot/cewe.png"
          alt="English Club Mascot"
          className="w-36 h-36 object-contain mx-auto drop-shadow-lg"
        />
      </motion.div>

      {/* Floating decorative icons */}
      <motion.div
        animate={{ y: [0, -6, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-8 top-28 text-ec-navy-light"
      >
        <Sparkles className="w-5 h-5" />
      </motion.div>
      <motion.div
        animate={{ y: [0, -5, 0], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-8 top-36 text-ec-red-light"
      >
        <Sparkles className="w-4 h-4" />
      </motion.div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-ec-navy text-center mt-4 mb-2">
        Let's Make English Club Better!
      </h1>
      <p className="text-center text-lg font-semibold text-ec-red mb-6">
        Your Voice Matters!
      </p>

      {/* Content card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="bg-white rounded-xl shadow-md p-6 sm:p-8 text-left space-y-4 text-gray-700 leading-relaxed"
      >
        <p className="font-medium text-gray-900">
          Halo, teman-teman English Club!
        </p>

        <p>
          Gimana menurut kalian kegiatan English Club selama ini?
          Apakah sudah seru, nyaman, dan sesuai dengan yang kalian
          harapkan?
        </p>

        <p>
          Kami sadar bahwa belakangan ini partisipasi dalam
          pertemuan rutin mulai mengalami penurunan. Karena itu,
          kami ingin mendengar langsung pendapat kalian!
        </p>

        <p>
          Melalui survei singkat ini, kami ingin tahu apa saja
          kendala yang kalian alami, hal-hal yang perlu diperbaiki,
          serta kegiatan seperti apa yang sebenarnya kalian inginkan.
        </p>

        <p>
          Nggak perlu takut untuk memberikan kritik atau saran.
          Semua pendapat sangat berarti buat kami dan akan menjadi
          bahan evaluasi untuk membuat English Club jadi tempat
          belajar yang lebih seru, nyaman, dan terbuka untuk semua
          level kemampuan bahasa Inggris.
        </p>

        <p className="font-medium text-ec-navy">
          Survei ini hanya membutuhkan waktu sekitar 3-5 menit.
        </p>

        <p className="font-semibold text-gray-900">
          Yuk, bantu kami berkembang bersama!
        </p>

        <p className="italic text-ec-red">
          Every opinion matters. Let's grow together!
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
        className="inline-flex items-center gap-2 px-8 py-4 bg-ec-navy text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all mt-8"
      >
        Mulai Isi
        <ArrowRight className="w-5 h-5" />
      </motion.button>
    </div>
  )
}
