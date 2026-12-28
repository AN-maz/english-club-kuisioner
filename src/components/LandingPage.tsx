import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

interface Props {
  onStart: () => void
}

export default function LandingPage({ onStart }: Props) {
  return (
    <div className="min-h-[calc(100vh-4rem)] grid grid-cols-1 md:grid-cols-2">
      {/* Left: Navy with Mascot */}
      <div className="relative flex items-center justify-center bg-ec-navy p-8 md:p-12 overflow-hidden">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full" />
          <div className="absolute top-40 right-16 w-1.5 h-1.5 bg-white rounded-full" />
          <div className="absolute bottom-20 left-1/3 w-1 h-1 bg-white rounded-full" />
          <div className="absolute top-1/2 right-8 w-2 h-2 bg-white rounded-full" />
          <div className="absolute bottom-1/3 left-8 w-1.5 h-1.5 bg-white rounded-full" />
        </div>

        {/* EC Logo */}
        <div className="absolute top-6 left-6">
          <img
            src="/ec-logo.png"
            alt="English Club"
            className="w-14 h-14 rounded-full shadow-lg"
          />
        </div>

        {/* Mascot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [0, 2, -2, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src="/maskot/cewe.png"
              alt="English Club Mascot"
              className="w-52 h-52 md:w-64 md:h-64 object-contain drop-shadow-2xl"
            />
          </motion.div>

          {/* Sparkles around mascot */}
          <motion.div
            animate={{ y: [0, -8, 0], opacity: [0.5, 1, 0.5], scale: [0.9, 1.2, 0.9] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-4 -left-6"
          >
            <Sparkles className="w-6 h-6 text-white/60" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -6, 0], opacity: [0.4, 0.8, 0.4], scale: [1, 0.7, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-2 -right-8"
          >
            <Sparkles className="w-5 h-5 text-white/50" />
          </motion.div>
          <motion.div
            animate={{ rotate: [0, 12, -12, 0], y: [0, -5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 -right-12"
          >
            <Sparkles className="w-4 h-4 text-white/40" />
          </motion.div>
        </motion.div>
      </div>

      {/* Right: White with Text */}
      <div className="bg-white flex items-center justify-center p-8 md:p-12">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-lg space-y-4 text-left"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-ec-navy leading-tight mb-2">
            Let's Make English Club Better!
          </h1>
          <p className="text-lg font-semibold text-ec-red mb-5">
            Your Voice Matters!
          </p>

          <p className="text-gray-900 font-medium">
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
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-ec-red text-white font-semibold rounded-xl shadow-lg shadow-ec-red/20 hover:bg-ec-red-light transition-all mt-3"
          >
            Mulai Isi
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
