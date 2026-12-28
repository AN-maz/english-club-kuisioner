import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

interface Props {
  onStart: () => void
}

export default function LandingPage({ onStart }: Props) {
  return (
    <div className="min-h-[calc(100vh-4rem)] md:h-[calc(100vh-4rem)] md:overflow-hidden grid grid-cols-1 md:grid-cols-2">
      {/* Left: Navy with Mascot */}
      <div className="relative flex items-center justify-center bg-ec-navy p-6 md:p-8 overflow-hidden">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full" />
          <div className="absolute top-40 right-16 w-1.5 h-1.5 bg-white rounded-full" />
          <div className="absolute bottom-20 left-1/3 w-1 h-1 bg-white rounded-full" />
          <div className="absolute top-1/2 right-8 w-2 h-2 bg-white rounded-full" />
          <div className="absolute bottom-1/3 left-8 w-1.5 h-1.5 bg-white rounded-full" />
        </div>

        {/* EC Logo */}
        <div className="absolute top-5 left-5">
          <img
            src="/ec-logo.png"
            alt="English Club"
            className="w-12 h-12 rounded-full shadow-lg"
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
              className="w-44 h-44 md:w-60 md:h-60 object-contain drop-shadow-2xl"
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
      <div className="bg-white flex items-center justify-center p-6 md:px-10 md:py-6">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-lg space-y-2.5 text-left"
        >
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-ec-navy leading-tight">
              Let's Make English Club Better!
            </h1>
            <p className="text-base font-semibold text-ec-red mt-1">
              Your Voice Matters!
            </p>
          </div>

          <p className="text-sm text-gray-900 font-medium pt-1">
            Halo, teman-teman English Club!
          </p>

          <p className="text-sm text-gray-600 leading-relaxed">
            Gimana menurut kalian kegiatan English Club selama ini? Belakangan
            ini partisipasi di pertemuan rutin mulai menurun, jadi kami ingin
            mendengar langsung pendapat kalian!
          </p>

          <p className="text-sm text-gray-600 leading-relaxed">
            Melalui survei singkat ini, ceritakan kendala yang kalian alami, hal
            yang perlu diperbaiki, atau kegiatan seru yang kalian inginkan.
            Nggak perlu ragu memberi kritik atau saran—semua masukan akan jadi
            bahan evaluasi agar English Club makin nyaman untuk semua level.
          </p>

          <div className="pt-1 space-y-1 text-sm">
            <p className="text-ec-navy font-medium">
              ⏱ Hanya butuh waktu sekitar 3–5 menit.
            </p>
            <p className="italic text-ec-red font-medium">
              Every opinion matters. Let's grow together!
            </p>
          </div>

          {/* CTA */}
          <div className="pt-3">
            <motion.button
              onClick={onStart}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 px-7 py-3 bg-ec-red text-white text-sm font-semibold rounded-xl shadow-lg shadow-ec-red/20 hover:bg-ec-red-light transition-all"
            >
              Mulai Isi
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
