import { motion } from 'framer-motion'

interface Props {
  current: number
  total: number
}

const labels = ['Biodata', 'Kuisioner']

export default function StepIndicator({ current, total }: Props) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className="flex items-center gap-2">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              i + 1 === current
                ? 'bg-ec-red text-white'
                : i + 1 < current
                  ? 'bg-ec-navy-light/70 text-white'
                  : 'bg-white/10 text-ec-text-muted'
            }`}
          >
            {i + 1 < current ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              i + 1
            )}
          </motion.div>
          <span
            className={`text-sm ${
              i + 1 === current ? 'text-white font-semibold' : 'text-ec-text-muted'
            }`}
          >
            {labels[i]}
          </span>
          {i < total - 1 && (
            <div className={`w-8 h-0.5 ${i < current ? 'bg-ec-red' : 'bg-white/15'}`} />
          )}
        </div>
      ))}
    </div>
  )
}
