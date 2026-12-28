import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Zap,
  Trophy,
} from 'lucide-react'
import type { QuestionnaireResponse } from '../App'

interface Props {
  onSubmit: (data: QuestionnaireResponse) => void
}

// Question definitions — edit here to add/change questions
const questions: {
  id: string
  text: string
  type: 'text' | 'select' | 'radio' | 'textarea'
  options?: string[]
  required: boolean
}[] = [
  {
    id: 'q1',
    text: 'Bagaimana penilaianmu terhadap materi pertemuan terakhir?',
    type: 'radio',
    options: [
      'Sangat Memuaskan',
      'Memuaskan',
      'Cukup',
      'Kurang',
      'Buruk',
    ],
    required: true,
  },
  {
    id: 'q2',
    text: 'Topic apa yang paling kamu nikmati selama ini?',
    type: 'text',
    required: false,
  },
  {
    id: 'q3',
    text: 'Format kegiatan apa yang paling kamu sukai?',
    type: 'radio',
    options: [
      'Presentation & Diskusi',
      'Role Play / Conversation',
      'Games & Interactive',
      'Debate',
      'Free Discussion',
    ],
    required: true,
  },
  {
    id: 'q4',
    text: 'Ada hal yang ingin kamu usulkan untuk pertemuan berikutnya?',
    type: 'textarea',
    required: false,
  },
  {
    id: 'q5',
    text: 'Seberapa nyaman kamu dengan tempo pertemuan?',
    type: 'radio',
    options: [
      'Sangat Nyaman',
      'Nyaman',
      'Cukup',
      'Terlalu Cepat',
      'Terlalu Lambat',
    ],
    required: true,
  },
]

const XP_PER_QUESTION = 20
const inputClass =
  'w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-ec-text-muted focus:ring-2 focus:ring-ec-red-light focus:border-ec-red-light outline-none transition'

export default function QuestionnaireForm({ onSubmit }: Props) {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<QuestionnaireResponse>({})
  const [loading, setLoading] = useState(false)

  const isLast = current === questions.length - 1
  const isFirst = current === 0
  const q = questions[current]

  const answeredCount = Object.keys(answers).length
  const xp = answeredCount * XP_PER_QUESTION
  const progressPercent = ((current + 1) / questions.length) * 100

  const setAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [q.id]: value }))
  }

  const handleFinish = () => {
    setLoading(true)
    console.log('Final submission:', answers)
    setTimeout(() => {
      setLoading(false)
      onSubmit(answers)
    }, 800)
  }

  return (
    <div>
      {/* XP Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-ec-text-muted flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-ec-red-light" />
            XP
          </span>
          <span className="text-xs font-bold text-ec-red-light">
            {xp} XP
          </span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-ec-red to-ec-red-light rounded-full"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Quest label */}
      <div className="text-center mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ec-navy-soft/60 border border-ec-navy-light/30 text-xs font-medium text-ec-text">
          <Star className="w-3.5 h-3.5 text-ec-red-light" />
          Quest {current + 1} dari {questions.length}
        </span>
      </div>

      {/* Card */}
      <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-ec-red via-ec-navy-light to-ec-red" />

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="p-6 sm:p-8"
          >
            {q.required && (
              <span className="inline-block text-xs font-medium text-ec-red-light mb-3">
                Quest wajib
              </span>
            )}

            {/* Question text */}
            <p className="text-lg font-semibold text-white mb-5">
              {q.text}
            </p>

            {/* Input */}
            {q.type === 'text' && (
              <input
                type="text"
                value={answers[q.id] || ''}
                onChange={(e) => setAnswer(e.target.value)}
                className={inputClass}
                placeholder="Tulis jawabanmu..."
              />
            )}

            {q.type === 'textarea' && (
              <textarea
                rows={4}
                value={answers[q.id] || ''}
                onChange={(e) => setAnswer(e.target.value)}
                className={`${inputClass} resize-none`}
                placeholder="Tulis jawabanmu..."
              />
            )}

            {q.type === 'radio' && q.options && (
              <div className="space-y-2">
                {q.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAnswer(opt)}
                    className={`w-full text-left px-4 py-3 rounded-lg border transition ${
                      answers[q.id] === opt
                        ? 'border-ec-red bg-ec-red/15 text-white font-medium'
                        : 'border-white/20 text-ec-text hover:border-ec-navy-light hover:bg-white/5'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {q.type === 'select' && q.options && (
              <select
                value={answers[q.id] || ''}
                onChange={(e) => setAnswer(e.target.value)}
                className={inputClass}
              >
                <option value="" disabled className="bg-ec-navy text-ec-text">
                  Pilih jawaban
                </option>
                {q.options.map((opt) => (
                  <option key={opt} value={opt} className="bg-ec-navy text-white">
                    {opt}
                  </option>
                ))}
              </select>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/10">
          <button
            type="button"
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
            disabled={isFirst}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium transition ${
              isFirst
                ? 'text-white/30 cursor-not-allowed'
                : 'text-ec-text hover:bg-white/10'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Prev
          </button>

          {!isLast ? (
            <button
              type="button"
              onClick={() => setCurrent((c) => Math.min(questions.length - 1, c + 1))}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-medium bg-ec-navy-light text-white hover:bg-ec-navy transition"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              disabled={loading}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-medium bg-ec-red text-white hover:bg-ec-red-light transition disabled:opacity-60 shadow-lg shadow-ec-red/20"
            >
              {loading ? (
                'Mengirim...'
              ) : (
                <>
                  <Trophy className="w-4 h-4" />
                  Selesai Misi
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
