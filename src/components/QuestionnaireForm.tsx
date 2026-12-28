import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Send } from 'lucide-react'
import type { QuestionnaireResponse } from '../App'

interface Props {
  onSubmit: (data: QuestionnaireResponse) => void | Promise<void>
}

// Question definitions (17 original + 3 new from friend = 20)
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
  // --- Kehadiran & Kendala ---
  {
    id: 'q1',
    section: 'Kehadiran',
    text: 'Seberapa sering kamu ikut pertemuan rutin English Club?',
    type: 'radio',
    options: [
      'Hampir selalu ikut',
      'Sering ikut',
      'Kadang-kadang ikut',
      'Jarang ikut',
      'Sudah lama tidak ikut',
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
    text: 'Kalau akhir-akhir ini kamu jarang ikut pertemuan, kira-kira apa alasannya?',
    type: 'checkbox',
    hint: 'Boleh pilih lebih dari satu',
    options: [
      'Jadwal hari Sabtu kurang cocok',
      'Bentrok dengan kegiatan UKM atau organisasi lain',
      'Ada urusan kuliah, tugas, atau praktikum',
      'Ada pekerjaan atau kesibukan pribadi',
      'Lupa atau kurang tahu kalau ada pertemuan',
      'Mulai kehilangan semangat untuk ikut',
      'Kegiatan yang diadakan kurang menarik',
      'Alasan lainnya',
    ],
    required: true,
    otherLabel: 'Alasan lainnya',
  },
  {
    id: 'q4',
    section: 'Kendala',
    text: 'Apakah ada hal lain yang ingin kamu sampaikan terkait kendala kehadiranmu?',
    type: 'textarea',
    required: false,
  },
  // --- Jadwal ---
  {
    id: 'q5',
    section: 'Jadwal',
    text: 'Menurut kamu, jadwal pertemuan setiap hari Sabtu sudah cocok belum?',
    type: 'radio',
    options: [
      'Sudah cocok banget',
      'Cukup cocok',
      'Kurang cocok',
      'Tidak cocok sama sekali',
    ],
    required: true,
  },
  {
    id: 'q6',
    section: 'Jadwal',
    text: 'Kalau jadwal Sabtu kurang cocok, kamu lebih prefer pertemuan di hari atau waktu kapan?',
    type: 'radio',
    options: [
      'Jumat sore',
      'Sabtu pagi',
      'Sabtu siang/sore',
      'Minggu pagi',
      'Minggu siang/sore',
      'Hari atau waktu lainnya',
      'Sabtu sebenarnya sudah cocok',
    ],
    required: true,
    otherLabel: 'Hari atau waktu lainnya',
  },
  {
    id: 'q7',
    section: 'Jadwal',
    text: 'Menurutmu, apa yang bisa dilakukan agar kegiatan EC lebih mudah diikuti oleh seluruh member?',
    type: 'textarea',
    required: false,
  },
  // --- Kenyamanan & Kepercayaan Diri ---
  {
    id: 'q8',
    section: 'Kenyamanan',
    text: 'Pernah tidak kamu merasa minder atau kurang percaya diri untuk ikut English Club karena merasa bahasa Inggrismu masih kurang?',
    type: 'radio',
    options: [
      'Sering banget',
      'Kadang-kadang',
      'Jarang',
      'Tidak pernah',
    ],
    required: true,
  },
  {
    id: 'q9',
    section: 'Kenyamanan',
    text: 'Apa yang biasanya bikin kamu kurang nyaman atau ragu untuk ikut kegiatan English Club?',
    type: 'checkbox',
    hint: 'Boleh pilih lebih dari satu',
    options: [
      'Takut salah kalau ngomong bahasa Inggris',
      'Takut diketawain atau dinilai orang lain',
      'Merasa kemampuan bahasa Inggrisku masih kurang',
      'Susah memahami apa yang dibicarakan',
      'Malu atau tidak terbiasa ngomong di depan banyak orang',
      'Belum terlalu akrab dengan anggota lainnya',
      'Sejauh ini tidak ada kendala',
      'Lainnya',
    ],
    required: true,
    otherLabel: 'Lainnya',
  },
  {
    id: 'q10',
    section: 'Kenyamanan',
    text: 'Menurut kamu, suasana pertemuan English Club selama ini gimana?',
    type: 'radio',
    options: [
      'Seru, santai, dan nyaman',
      'Cukup nyaman',
      'Biasa aja',
      'Agak kaku dan kurang interaktif',
      'Kurang nyaman untuk ikut berpartisipasi',
    ],
    required: true,
  },
  // --- Kegiatan & Materi ---
  {
    id: 'q11',
    section: 'Kegiatan & Materi',
    text: 'Menurut kamu, kegiatan English Club selama ini sudah menarik belum?',
    type: 'radio',
    options: [
      'Menarik banget',
      'Cukup menarik',
      'Biasa aja',
      'Kurang menarik',
      'Tidak menarik',
    ],
    required: true,
  },
  {
    id: 'q12',
    section: 'Kegiatan & Materi',
    text: 'Kegiatan apa yang paling ingin kamu lakukan di English Club?',
    type: 'checkbox',
    hint: 'Boleh pilih lebih dari satu',
    options: [
      'Speaking practice (latihan ngobrol bahasa Inggris)',
      'English games (belajar sambil bermain)',
      'Group discussion (diskusi bareng)',
      'Debate (debat bahasa Inggris)',
      'Movie watching (nonton film berbahasa Inggris)',
      'Grammar & vocabulary (belajar tata bahasa dan kosakata)',
      'Public speaking & storytelling',
      'Sharing session',
      'Lainnya',
    ],
    required: true,
    otherLabel: 'Lainnya',
  },
  {
    id: 'q13',
    section: 'Kegiatan & Materi',
    text: 'Menurut kamu, materi dan kegiatan yang diberikan selama ini sudah cocok belum untuk anggota dengan kemampuan bahasa Inggris yang berbeda-beda?',
    type: 'radio',
    options: [
      'Sudah cocok banget',
      'Cukup cocok',
      'Kurang cocok, kadang terlalu sulit',
      'Kurang cocok, kadang terlalu mudah',
      'Belum bisa menilai',
    ],
    required: true,
  },
  // --- Harapan & Evaluasi ---
  {
    id: 'q14',
    section: 'Harapan & Evaluasi',
    text: 'Menurut kamu, apa yang perlu diperbaiki dari pertemuan English Club ke depannya?',
    type: 'checkbox',
    hint: 'Boleh pilih lebih dari satu',
    options: [
      'Kegiatannya lebih bervariasi dan tidak monoton',
      'Lebih banyak praktik daripada teori',
      'Materi lebih mudah dipahami, terutama untuk pemula',
      'Suasana pertemuan lebih santai dan interaktif',
      'Lebih banyak kesempatan untuk setiap anggota berbicara',
      'Jadwal pertemuan lebih fleksibel',
      'Informasi pertemuan lebih jelas dan konsisten',
      'Lainnya',
    ],
    required: true,
    otherLabel: 'Lainnya',
  },
  {
    id: 'q15',
    section: 'Harapan & Evaluasi',
    text: 'Kalau ada perubahan atau peningkatan dalam kegiatan English Club, seberapa besar keinginanmu untuk kembali aktif ikut pertemuan?',
    type: 'radio',
    options: [
      'Sangat ingin',
      'Ingin',
      'Biasa aja',
      'Kurang tertarik',
      'Tidak tertarik',
    ],
    required: true,
  },
  {
    id: 'q16',
    section: 'Harapan & Evaluasi',
    text: 'Ada kegiatan atau konsep baru yang ingin kamu usulkan untuk English Club?',
    type: 'textarea',
    required: false,
  },
  {
    id: 'q17',
    section: 'Harapan & Evaluasi',
    text: 'Ada kritik, saran, atau hal yang selama ini ingin kamu sampaikan ke pengurus English Club?',
    type: 'textarea',
    required: false,
  },
  // --- Pengembangan Diri ---
  {
    id: 'q18',
    section: 'Pengembangan Diri',
    text: 'Seberapa besar kamu merasa English Club membantu peningkatan kemampuan bahasa Inggrismu sejauh ini?',
    type: 'radio',
    options: [
      'Sangat membantu',
      'Membantu',
      'Sedikit membantu',
      'Tidak terasa pengaruhnya',
    ],
    required: true,
  },
  {
    id: 'q19',
    section: 'Pengembangan Diri',
    text: 'Metode belajar apa yang efektif untuk kamu?',
    type: 'checkbox',
    hint: 'Boleh pilih lebih dari satu',
    options: [
      'Ngobrol langsung (conversation)',
      'Nonton konten (film, podcast, YouTube)',
      'Belajar dari buku atau materi terstruktur',
      'Ikut komunitas atau kelompok belajar',
      'Menulis (jurnal, social media, dll)',
    ],
    required: true,
  },
  {
    id: 'q20',
    section: 'Pengembangan Diri',
    text: 'Apakah kamu merasa diterima dan welcome di lingkungan English Club?',
    type: 'radio',
    options: [
      'Sangat merasa diterima',
      'Cukup merasa diterima',
      'Biasa aja',
      'Kurang merasa diterima',
      'Tidak merasa diterima',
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
