import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

interface Props {
  onStart: () => void
}

export default function LandingPage({ onStart }: Props) {
  return (
    <div className="relative">
      {/* EC Logo - top left corner */}
      <div className="absolute top-0 left-0">
        <img
          src="/ec-logo.png"
          alt="English Club"
          className="w-14 h-14 rounded-full shadow-md"
        />
      </div>

      {/* Two-column layout on desktop, stacked on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-16 md:pt-0">
        {/* Left: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-left space-y-4"
        >
          <h1 className="text-3xl font-bold text-ec-navy mb-1">
            Let's Make English Club Better!
          </h1>
          <p className="text-lg font-semibold text-ec-red mb-4">
            Your Voice Matters!
          </p>

          <p className="text-gray-700 leading-relaxed font-medium text-gray-900">
            Halo, teman-teman English Club!
          </p>

          <p className="text-gray-600 leading-relaxed">
            Gimana menurut kalian kegiatan English Club selama ini?
            Apakah sudah seru, nyaman, dan sesuai dengan yang kalian
            harapkan?
          </p>

          <p className="text-gray-600 leading-relaxed">
            Kami sadar bahwa belakangan ini partisipasi dalam
            pertemuan rutin mulai mengalami penurunan. Karena itu,
            kami ingin mendengar langsung pendapat kalian!
          </p>

          <p className="text-gray-600 leading-relaxed">
            Melalui survei singkat ini, kami ingin tahu apa saja
            kendala yang kalian alami, hal-hal yang perlu diperbaiki,
            serta kegiatan seperti apa yang sebenarnya kalian inginkan.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Nggak perlu takut untuk memberikan kritik atau saran.
            Semua pendapat sangat berarti buat kami dan akan menjadi
            bahan evaluasi untuk membuat English Club jadi tempat
            belajar yang lebih seru, nyaman, dan terbuka untuk semua
            level kemampuan bahasa Inggris.
          </p>

          <p className="text-ec-navy font-medium">
            Survei ini hanya membutuhkan waktu sekitar 3-5 menit.
          </p>

          <p className="font-semibold text-gray-900">
            Yuk, bantu kami berkembang bersama!
          </p>

          <p className="italic text-ec-red font-medium">
            Every opinion matters. Let's grow together!
          </p>

          {/* CTA */}
          <motion.button
            onClick={onStart}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-ec-navy text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all mt-4"
          >
            Mulai Isi
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

        {/* Right: Mascot */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative flex items-center justify-center"
        >
          {/* Mascot with idle animation */}
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 2, -2, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src="/maskot/cewe.png"
              alt="English Club Mascot"
              className="w-full max-w-[320px] h-auto object-contain drop-shadow-2xl"
            />
          </motion.div>

          {/* Floating decorative sparkles */}
          <motion.div
            animate={{ y: [0, -8, 0], opacity: [0.4, 0.9, 0.4], scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-8 left-8 text-ec-navy-light"
          >
            <Sparkles className="w-6 h-6" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -6, 0], opacity: [0.3, 0.7, 0.3], scale: [1, 0.8, 1] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-12 right-8 text-ec-red-light"
          >
            <Sparkles className="w-5 h-5" />
          </motion.div>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0], y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-20 right-4 text-ec-navy opacity-30"
          >
            <Sparkles className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
