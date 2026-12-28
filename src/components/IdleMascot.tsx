import { motion } from 'framer-motion'
import { BookOpen, PenLine, Star, Feather } from 'lucide-react'

function FloatingIcon({
  icon: Icon,
  color,
  x,
  y,
  duration,
}: {
  icon: React.ElementType
  color: string
  x: string
  y: string
  duration: number
}) {
  return (
    <motion.div
      className={`absolute ${x} ${y} ${color}`}
      animate={{
        y: [0, -8, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <Icon className="w-5 h-5" />
    </motion.div>
  )
}

export default function IdleMascot() {
  return (
    <div className="relative flex justify-center py-8">
      {/* Main book icon - gentle bob */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative"
      >
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-red-600 to-blue-600 flex items-center justify-center shadow-lg">
          <BookOpen className="w-10 h-10 text-white" />
        </div>
      </motion.div>

      {/* Floating decorative icons */}
      <FloatingIcon
        icon={PenLine}
        color="text-red-400"
        x="-left-16 top-2"
        y="0"
        duration={2.8}
      />
      <FloatingIcon
        icon={Star}
        color="text-blue-400"
        x="-right-16 top-6"
        y="0"
        duration={3.2}
      />
      <FloatingIcon
        icon={Feather}
        color="text-red-300"
        x="-left-24 -top-4"
        y="0"
        duration={3.6}
      />
      <FloatingIcon
        icon={PenLine}
        color="text-blue-300"
        x="-right-24 -top-2"
        y="0"
        duration={2.5}
      />
    </div>
  )
}
