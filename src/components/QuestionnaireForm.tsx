import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Send } from 'lucide-react'
import type { QuestionnaireResponse } from '../App'

interface Props {
  onSubmit: (data: QuestionnaireResponse) => void | Promise<void>
}

// Question definitions
const questions: {
  id: string
  section: string
  text: string
  type: 'text' | 'radio' | 'checkbox' | 'textarea'
  options?: string[]
  required: boolean
  hint?: string
  otherLabel?: string // option text that triggers a "write your own" input
}[] = [
  {
    id: 'q1',
    section: 'Kehadiran',
    text: 'Seberapa sering kamu mengikuti kegiatan rutin English Club?',
    type: 'radio',
    options: [
      'Selalu hadir',
      'Sering hadir',
      'Kadang-kadang hadir',
      'Jarang hadir',
      'Hampir tidak pernah hadir',
    ],
    required: true,
  },
  {
    id: 'q2',
    section: 'Kendala',
    text: 'Apakah kamu memiliki kendala yang membuatmu sulit mengikuti kegiatan English Club?',
    type: 'radio',
    options: [
      'Ya, ada',
      'Tidak ada',
      'Terkadang ada, tergantung situasi',
    ],
    required: true,
  },
  {
    id: 'q3',
    section: 'Kendala',
    text: 'Jika ada, apa saja kendala yang biasanya kamu alami sehingga tidak dapat menghadiri kegiatan EC?',
    type: 'checkbox',
    hint: 'Boleh pilih lebih dari satu',
    options: [
      'Jadwal kuliah atau kegiatan akademik yang bentrok',
      'Tugas kuliah atau deadline',
      'Kegiatan organisasi atau kepanitiaan lain',
      'Pekerjaan atau kesibukan pribadi',
      'Kendala transportasi atau jarak tempat tinggal',
      'Kondisi kesehatan',
      'Kurangnya informasi mengenai jadwal kegiatan',
      'Kurang percaya diri atau masih merasa kesulitan mengikuti kegiatan',
      'Kurang tertarik dengan jenis kegiatan yang diadakan',
      'Kendala lainnya',
    ],
    required: true,
    otherLabel: 'Kendala lainnya',
  },
  {
    id: 'q4',
    section: 'Kendala',
    text: 'Apakah ada hal lain yang ingin kamu sampaikan terkait kendala kehadiranmu?',
    type: 'textarea',
    required: false,
  },
  {
    id: 'q5',
    section: 'Jadwal',
    text: 'Apakah jadwal kegiatan EC saat ini sudah sesuai dengan waktu luangmu?',
    type: 'radio',
    options: [
      'Sudah sesuai',
      'Cukup sesuai',
      'Kurang sesuai',
      'Tidak sesuai',
    ],
    required: true,
  },
  {
    id: 'q6',
    section: 'Saran',
    text: 'Menurutmu, apa yang bisa dilakukan agar kegiatan EC lebih mudah diikuti oleh seluruh member?',
    type: 'textarea',
    required: false,
  },
  {
    id: 'q7',
    section: 'Saran',
    text: 'Apakah ada saran atau masukan untuk pengurus English Club agar kegiatan ke depannya lebih baik?',
    type: 'textarea',
    required: false,
  },
  {
    id: 'q8',
    section: 'Partisipasi',
    text: 'Apakah kamu bersedia untuk lebih aktif berpartisipasi dalam kegiatan English Club ke depannya?',
    type: 'radio',
    options: [
      'Ya, tentu',
      'Akan diusahakan',
      'Masih perlu menyesuaikan dengan kesibukan',
      'Belum bisa memastikan',
    ],
    required: true,
  },
]

const inputClass =
  'w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ec-navy-light focus:border-ec-navy-light outline-none transition text-gray-800 placeholder-gray-400'

export default function QuestionnaireForm({ onSubmit }: Props) {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<QuestionnaireResponse>({})
  const [loading, setLoading] = useState(false)

  const isLast = current === questions.length - 1
  const isFirst = current === 0
  const q = questions[current]

  const progressPercent = ((current + 1) / questions.length) * 100

  const setSingleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [q.id]: value }))
  }

  const toggleCheckbox = (value: string) => {
    setAnswers((prev) => {
      const currentVal = prev[q.id] || ''
      const arr = currentVal ? currentVal.split('|') : []
      if (arr.includes(value)) {
        return { ...prev, [q.id]: arr.filter((v) => v !== value).join('|') }
      } else {
        return { ...prev, [q.id]: [...arr, value].join('|') }
      }
    })
  }

  // Check if the "other" option is selected
  const isOtherSelected = () => {
    if (!q.otherLabel) return false
    if (q.type === 'radio') {
      return answers[q.id] === q.otherLabel
    }
    if (q.type === 'checkbox') {
      return (answers[q.id] || '').split('|').includes(q.otherLabel)
    }
    return false
  }

  const handleFinish = async () => {
    setLoading(true)
    try {
      await onSubmit(answers)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-gray-500">
            {current + 1} / {questions.length}
          </span>
          <span className="text-xs font-medium text-ec-navy">{Math.round(progressPercent)}% selesai</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-ec-navy to-ec-navy-light rounded-full"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Section label */}
      <div className="text-center mb-4">
        <span className="inline-block px-3 py-1.5 rounded-full bg-ec-navy-soft text-ec-navy text-xs font-semibold">
          {q.section}
        </span>
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-ec-navy via-ec-navy-light to-ec-red" />

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50, scale: 0.92, rotate: -1.5 }}
            animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, x: -40, scale: 0.95, rotate: 1 }}
            transition={{ type: 'spring', stiffness: 350, damping: 22, mass: 0.7 }}
            className="p-6 sm:p-8"
          >
            {/* Hint */}
            {q.hint && (
              <p className="text-xs text-ec-red font-medium mb-3">{q.hint}</p>
            )}
            {q.required && !q.hint && (
              <p className="text-xs text-gray-400 mb-3">Wajib diisi</p>
            )}
            {!q.required && !q.hint && (
              <p className="text-xs text-gray-400 mb-3">Opsional</p>
            )}

            {/* Question text */}
            <p className="text-lg font-semibold text-gray-900 mb-5">
              {q.text}
            </p>

            {/* Input - radio */}
            {q.type === 'radio' && q.options && (
              <div className="space-y-2">
                {q.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSingleAnswer(opt)}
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

            {/* Input - checkbox (multi-select) */}
            {q.type === 'checkbox' && q.options && (
              <div className="space-y-2">
                {q.options.map((opt) => {
                  const selected = (answers[q.id] || '').split('|').includes(opt)
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleCheckbox(opt)}
                      className={`w-full text-left px-4 py-3 rounded-lg border transition flex items-center gap-3 ${
                        selected
                          ? 'border-ec-navy bg-ec-navy-soft text-ec-navy font-medium'
                          : 'border-gray-200 text-gray-700 hover:border-ec-navy-light hover:bg-gray-50'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 ${
                          selected
                            ? 'bg-ec-navy border-ec-navy'
                            : 'border-gray-300'
                        }`}
                      >
                        {selected && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </span>
                      {opt}
                    </button>
                  )
                })}
              </div>
            )}

            {/* Conditional "other" input */}
            <AnimatePresence>
              {isOtherSelected() && q.otherLabel && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-3 overflow-hidden"
                >
                  <input
                    type="text"
                    value={answers[`${q.id}_other`] || ''}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        [`${q.id}_other`]: e.target.value,
                      }))
                    }
                    className={`${inputClass} border-ec-navy-light/50`}
                    placeholder="Tulis di sini..."
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input - textarea */}
            {q.type === 'textarea' && (
              <textarea
                rows={4}
                value={answers[q.id] || ''}
                onChange={(e) => setSingleAnswer(e.target.value)}
                className={`${inputClass} resize-none`}
                placeholder="Tulis jawabanmu di sini..."
              />
            )}

            {/* Input - text */}
            {q.type === 'text' && (
              <input
                type="text"
                value={answers[q.id] || ''}
                onChange={(e) => setSingleAnswer(e.target.value)}
                className={inputClass}
                placeholder="Tulis jawabanmu..."
              />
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
