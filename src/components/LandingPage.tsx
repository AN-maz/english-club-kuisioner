import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Gamepad2 } from 'lucide-react'

interface Props {
  onStart: () => void
}

export default function LandingPage({ onStart }: Props) {
  return (
    <div className="relative text-center">
      {/* Logo */}
      <motion.img
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        src="/ec-logo.png"
        alt="English Club"
        className="w-16 h-16 rounded-full mx-auto mb-4 shadow-lg"
      />

      {/* Mascot with idle animation */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 2, -2, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="inline-block mb-3"
      >
        <img
          src="/maskot/cewe.png"
          alt="English Club Mascot"
          className="w-44 h-44 object-contain mx-auto drop-shadow-xl"
        />
      </motion.div>

      {/* Floating sparkles */}
      <motion.div
        animate={{ y: [0, -8, 0], opacity: [0.3, 0.8, 0.3], scale: [0.8, 1.2, 0.8] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-10 top-36 text-ec-red-light"
      >
        <Sparkles className="w-5 h-5" />
      </motion.div>
      <motion.div
        animate={{ y: [0, -6, 0], opacity: [0.4, 0.9, 0.4], scale: [1, 0.7, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-10 top-40 text-ec-navy-light"
      >
        <Sparkles className="w-4 h-4" />
      </motion.div>
      <motion.div
        animate={{ rotate: [0, 12, -12, 0], y: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-20 top-52 text-ec-red"
      >
        <Gamepad2 className="w-4 h-4 opacity-40" />
      </motion.div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-white mt-4 mb-2">
        English Club
      </h1>
      <p className="text-base text-ec-text-muted mb-3">
        Kuisioner Evaluasi Pertemuan
      </p>

      {/* Gamified badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ec-navy-soft/60 border border-ec-navy-light/30 text-xs font-medium text-ec-text mb-8"
      >
        <Gamepad2 className="w-3.5 h-3.5 text-ec-red-light" />
        Complete all quests to earn XP
      </motion.div>

      {/* Info card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-6 text-left mb-8"
      >
        <h3 className="font-semibold text-white text-lg mb-3">
          Tentang Misi Ini
        </h3>
        <p className="text-ec-text leading-relaxed mb-3">
          Halo! Terima kasih sudah ikut pertemuan English Club.
          Kuisioner ini adalah misi kamu untuk membantu kami
          mengevaluasi konten yang sudah disampaikan, supaya
          pertemuan ke depannya lebih seru dan sesuai kebutuhan.
        </p>
        <p className="text-ec-text-muted leading-relaxed">
          Estimasi 3-5 menit. Setiap quest yang kamu selesaikan
          menambah poin XP kamu.
        </p>
      </motion.div>

      {/* CTA */}
      <motion.button
        onClick={onStart}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="inline-flex items-center gap-2 px-8 py-4 bg-ec-red text-white font-semibold rounded-xl shadow-lg shadow-ec-red/20 hover:bg-ec-red-light transition-all"
      >
        Mulai Misi
        <ArrowRight className="w-5 h-5" />
      </motion.button>
    </div>
  )
}
