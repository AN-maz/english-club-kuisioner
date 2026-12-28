import { motion } from 'framer-motion'
import { Send, ClipboardList } from 'lucide-react'
import type { QuestionnaireResponse } from '../App'

interface Props {
  onSubmit: (data: QuestionnaireResponse) => void
}

// Question definitions - edit here to add/change questions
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
    options: ['Sangat Memuaskan', 'Memuaskan', 'Cukup', 'Kurang', 'Buruk'],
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
    options: ['Sangat Nyaman', 'Nyaman', 'Cukup', 'Terlalu Cepat', 'Terlalu Lambat'],
    required: true,
  },
]

export default function QuestionnaireForm({ onSubmit }: Props) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const data: QuestionnaireResponse = {}
    questions.forEach((q) => {
      const val = fd.get(q.id)
      if (val) data[q.id] = val as string
    })
    onSubmit(data)
  }

  const inputClass =
    'w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ec-navy-light focus:border-ec-navy-light outline-none transition'

  return (
    <div>
      <div className="text-center mb-6">
        <ClipboardList className="w-8 h-8 text-ec-navy mx-auto mb-2" />
        <h2 className="text-2xl font-bold text-ec-navy mb-1">Kuisioner</h2>
        <p className="text-gray-500 text-sm">
          Berikan feedback tentang konten pertemuan
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {questions.map((q, idx) => (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.3 }}
            className="bg-white rounded-xl shadow-sm p-5"
          >
            <p className="text-sm font-medium text-gray-800 mb-3">
              {idx + 1}. {q.text}
              {q.required && <span className="text-ec-red ml-1">*</span>}
            </p>

            {q.type === 'text' && (
              <input
                name={q.id}
                type="text"
                required={q.required}
                className={inputClass}
                placeholder="Tulis jawabanmu..."
              />
            )}

            {q.type === 'textarea' && (
              <textarea
                name={q.id}
                rows={3}
                required={q.required}
                className={`${inputClass} resize-none`}
                placeholder="Tulis jawabanmu..."
              />
            )}

            {q.type === 'radio' && q.options && (
              <div className="space-y-2">
                {q.options.map((opt) => (
                  <label
                    key={opt}
                    className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg cursor-pointer hover:border-ec-navy-light hover:bg-ec-navy/5 transition"
                  >
                    <input
                      type="radio"
                      name={q.id}
                      value={opt}
                      required={q.required}
                      className="w-4 h-4 accent-ec-navy"
                    />
                    <span className="text-sm text-gray-700">{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {q.type === 'select' && q.options && (
              <select name={q.id} required={q.required} className={inputClass}>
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
        ))}

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 bg-gradient-to-r from-ec-navy to-ec-navy-light text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <Send className="w-5 h-5" />
          Kirim Jawaban
        </motion.button>
      </form>
    </div>
  )
}
