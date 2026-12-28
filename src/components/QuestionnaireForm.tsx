import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Send } from 'lucide-react'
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

const inputClass =
  'w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ec-navy-light focus:border-ec-navy-light outline-none transition'

export default function QuestionnaireForm({ onSubmit }: Props) {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<QuestionnaireResponse>({})
  const [loading, setLoading] = useState(false)

  const isLast = current === questions.length - 1
  const isFirst = current === 0
  const q = questions[current]

  const setAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [q.id]: value }))
  }

  const handleFinish = () => {
    setLoading(true)
    // Save all answers at once — replace with API call
    console.log('Final submission:', answers)
    setTimeout(() => {
      setLoading(false)
      onSubmit(answers)
    }, 800)
  }

  return (
    <div>
      {/* Progress dots */}
      <div className="flex items-center justify-center gap-2 mb-6">
        {questions.map((_, i) => (
          <div
            key={i}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === current
                ? 'w-8 bg-ec-navy'
                : i < current
                  ? 'w-2.5 bg-ec-navy/50'
                  : 'w-2.5 bg-gray-300'
            }`}
          />
        ))}
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="h-1.5 bg-gradient-to-r from-ec-navy via-ec-navy-light to-ec-red" />

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="p-6 sm:p-8"
          >
            {/* Question number */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-semibold text-ec-navy bg-ec-navy-soft px-2.5 py-1 rounded-full">
                {current + 1} / {questions.length}
              </span>
              {q.required && (
                <span className="text-xs text-ec-red">Wajib diisi</span>
              )}
            </div>

            {/* Question text */}
            <p className="text-lg font-semibold text-gray-900 mb-5">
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
                        ? 'border-ec-navy bg-ec-navy-soft text-ec-navy font-medium'
                        : 'border-gray-200 text-gray-700 hover:border-ec-navy-light hover:bg-gray-50'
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
                <option value="" disabled>
                  Pilih jawaban
                </option>
                {q.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50/50">
          <button
            type="button"
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
            disabled={isFirst}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium transition ${
              isFirst
                ? 'text-gray-300 cursor-not-allowed'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Prev
          </button>

          {!isLast ? (
            <button
              type="button"
              onClick={() => setCurrent((c) => Math.min(questions.length - 1, c + 1))}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-medium bg-ec-navy text-white hover:bg-ec-navy-light transition"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              disabled={loading}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-medium bg-ec-red text-white hover:bg-ec-red-light transition disabled:opacity-60"
            >
              {loading ? (
                'Mengirim...'
              ) : (
                <>
                  Selesai
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
