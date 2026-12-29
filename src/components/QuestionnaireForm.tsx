import { useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Send, Sparkles } from 'lucide-react'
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
  otherLabel?: string
  emoji?: string[] // emojis for options (same order)
}[] = [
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
    emoji: ['🔥', '👍', '🤔', '😅', '👋'],
    required: true,
  },
  {
    id: 'q2',
    section: 'Kendala',
    text: 'Apakah kamu memiliki kendala yang membuatmu sulit mengikuti kegiatan English Club?',
    type: 'radio',
    options: ['Ya, ada', 'Tidak ada', 'Terkadang ada, tergantung situasi'],
    emoji: ['😣', '😌', '🤷'],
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
    emoji: ['📅', '📋', '📚', '💼', '💤', '📉', '😑', '✏️'],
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
    emoji: ['🎯', '👌', '😕', '🙅'],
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
    emoji: ['🌅', '☀️', '🌇', '🌄', '🌆', '📝', '✅'],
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
  {
    id: 'q8',
    section: 'Kenyamanan',
    text: 'Pernah tidak kamu merasa minder atau kurang percaya diri untuk ikut English Club karena merasa bahasa Inggrismu masih kurang?',
    type: 'radio',
    options: ['Sering banget', 'Kadang-kadang', 'Jarang', 'Tidak pernah'],
    emoji: ['😰', '😬', '😐', '💪'],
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
    emoji: ['😬', '😨', '📉', '🤯', '😳', '🫥', '✨', '✏️'],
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
    emoji: ['🎉', '😊', '😐', '🧊', '😣'],
    required: true,
  },
  {
    id: 'q11',
    section: 'Kegiatan & Materi',
    text: 'Menurut kamu, kegiatan English Club selama ini sudah menarik belum?',
    type: 'radio',
    options: ['Menarik banget', 'Cukup menarik', 'Biasa aja', 'Kurang menarik', 'Tidak menarik'],
    emoji: ['🤩', '😋', '😐', '😕', '🥱'],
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
    emoji: ['🗣️', '🎮', '💬', '⚔️', '🎬', '📖', '🎤', '📢', '✏️'],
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
    emoji: ['🎯', '👌', '😵‍💫', '🥱', '🤷'],
    required: true,
  },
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
    emoji: ['🎨', '🏋️', '📗', '🛋️', '🎙️', '📆', '📢', '✏️'],
    required: true,
    otherLabel: 'Lainnya',
  },
  {
    id: 'q15',
    section: 'Harapan & Evaluasi',
    text: 'Kalau ada perubahan atau peningkatan dalam kegiatan English Club, seberapa besar keinginanmu untuk kembali aktif ikut pertemuan?',
    type: 'radio',
    options: ['Sangat ingin', 'Ingin', 'Biasa aja', 'Kurang tertarik', 'Tidak tertarik'],
    emoji: ['🚀', '👍', '😐', '🤔', '🙄'],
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
  {
    id: 'q18',
    section: 'Pengembangan Diri',
    text: 'Seberapa besar kamu merasa English Club membantu peningkatan kemampuan bahasa Inggrismu sejauh ini?',
    type: 'radio',
    options: ['Sangat membantu', 'Membantu', 'Sedikit membantu', 'Tidak terasa pengaruhnya'],
    emoji: ['🌟', '✨', '💡', '🌫️'],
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
    emoji: ['💬', '📺', '📖', '👥', '✍️'],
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
    emoji: ['🥰', '😊', '😐', '😟', '😢'],
    required: true,
  },
]

// Section color themes
const sectionThemes: Record<string, { accent: string; bg: string; bar: string; emoji: string }> = {
  'Kehadiran': { accent: 'text-ec-navy', bg: 'bg-blue-50/50', bar: 'from-blue-500 to-blue-400', emoji: '📍' },
  'Kendala': { accent: 'text-orange-600', bg: 'bg-orange-50/50', bar: 'from-orange-500 to-amber-400', emoji: '🚧' },
  'Jadwal': { accent: 'text-emerald-600', bg: 'bg-emerald-50/50', bar: 'from-emerald-500 to-teal-400', emoji: '📅' },
  'Kenyamanan': { accent: 'text-purple-600', bg: 'bg-purple-50/50', bar: 'from-purple-500 to-pink-400', emoji: '🫂' },
  'Kegiatan & Materi': { accent: 'text-rose-600', bg: 'bg-rose-50/50', bar: 'from-rose-500 to-red-400', emoji: '🎭' },
  'Harapan & Evaluasi': { accent: 'text-amber-600', bg: 'bg-amber-50/50', bar: 'from-amber-500 to-yellow-400', emoji: '🌈' },
  'Pengembangan Diri': { accent: 'text-cyan-600', bg: 'bg-cyan-50/50', bar: 'from-cyan-500 to-sky-400', emoji: '🚀' },
}

// Input sanitization (security)
const MAX_TEXT_LEN = 500
const MAX_OTHER_LEN = 200

function sanitizeInput(value: string, maxLen: number = MAX_TEXT_LEN): string {
  return value
    .replace(/<[^>]*>/g, '') // strip HTML tags
    .slice(0, maxLen)
}

// Confetti component
function Confetti() {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.5,
    size: Math.random() * 8 + 4,
    color: ['#C11B28', '#0A2265', '#F59E0B', '#10B981', '#8B5CF6', '#EC4899'][Math.floor(Math.random() * 6)],
    rotate: Math.random() * 360,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -20, x: `${p.x}vw`, opacity: 1, rotate: p.rotate }}
          animate={{ y: '110vh', rotate: p.rotate + 360 }}
          transition={{ duration: 2.5 + Math.random(), delay: p.delay, ease: 'easeIn' }}
          className="absolute"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.size > 6 ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  )
}

// (SectionComplete removed - using inline toast instead)

const inputClass =
  'w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ec-navy-light focus:border-ec-navy-light outline-none transition text-gray-800 placeholder-gray-400 text-base'

// Mascot pool for random display on each question
const MASCOTS = [
  '/maskot/cewe.png',
  '/maskot/cewe2.png',
  '/maskot/cewe3.png',
  '/maskot/cewe4.png',
  '/maskot/cewe5.png',
  '/maskot/cewe6.png',
  '/maskot/cewe7.png',
]

// Pick 2 random distinct mascots
function pickMascots(): { left: string; right: string } {
  const i = Math.floor(Math.random() * MASCOTS.length)
  let j = Math.floor(Math.random() * MASCOTS.length)
  while (j === i) j = Math.floor(Math.random() * MASCOTS.length)
  return { left: MASCOTS[i], right: MASCOTS[j] }
}

export default function QuestionnaireForm({ onSubmit }: Props) {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<QuestionnaireResponse>({})
  const [loading, setLoading] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [showSectionComplete, setShowSectionComplete] = useState(false)
  const [mascots, setMascots] = useState(() => pickMascots())
  const [popupMascot, setPopupMascot] = useState<string | null>(null)
  const [visited, setVisited] = useState<Set<number>>(new Set([0]))

  const isLast = current === questions.length - 1
  const isFirst = current === 0
  const q = questions[current]
  const theme = sectionThemes[q.section] || sectionThemes['Kehadiran']

  // Detect section change (for celebration)
  const nextSection = current < questions.length - 1 ? questions[current + 1].section : null
  const sectionChanged = nextSection !== null && nextSection !== q.section

  const progressPercent = ((current + 1) / questions.length) * 100

  const setSingleAnswer = useCallback((value: string) => {
    setAnswers((prev) => ({ ...prev, [q.id]: sanitizeInput(value) }))
  }, [q.id])

  const toggleCheckbox = useCallback((value: string) => {
    setAnswers((prev) => {
      const currentVal = prev[q.id] || ''
      const arr = currentVal ? currentVal.split('|') : []
      if (arr.includes(value)) {
        return { ...prev, [q.id]: arr.filter((v) => v !== value).join('|') }
      } else {
        return { ...prev, [q.id]: [...arr, value].join('|') }
      }
    })
  }, [q.id])

  const isOtherSelected = () => {
    if (!q.otherLabel) return false
    if (q.type === 'radio') return answers[q.id] === q.otherLabel
    if (q.type === 'checkbox') return (answers[q.id] || '').split('|').includes(q.otherLabel)
    return false
  }

  // Check if all required questions up to current are answered
  const canProceed = (() => {
    if (q.type === 'textarea' && !q.required) return true
    if (q.type === 'textarea') return true // textarea optional or always allow
    if (!q.required) return true
    if (q.type === 'radio') return !!answers[q.id]
    if (q.type === 'checkbox') return !!(answers[q.id] || '').split('|').filter(Boolean).length
    return true
  })()

  const handleNext = () => {
    if (!canProceed) return
    const nextIdx = Math.min(questions.length - 1, current + 1)
    // Show section celebration if entering a new section
    if (sectionChanged && questions[nextIdx].section !== q.section) {
      setShowSectionComplete(true)
      setTimeout(() => setShowSectionComplete(false), 1200)
    }
    // Show mascot popup ONLY on first visit to a question (not on revisit via Prev→Next)
    if (!visited.has(nextIdx)) {
      setPopupMascot(MASCOTS[Math.floor(Math.random() * MASCOTS.length)])
      setTimeout(() => setPopupMascot(null), 300)
      setVisited((prev) => {
        const next = new Set(prev)
        next.add(nextIdx)
        return next
      })
    }
    setMascots(pickMascots())
    setCurrent(nextIdx)
  }

  const handleFinish = async () => {
    setLoading(true)
    try {
      // Sanitize all text answers before submit
      const sanitized: QuestionnaireResponse = {}
      for (const [key, val] of Object.entries(answers)) {
        if (typeof val === 'string') {
          sanitized[key] = key.endsWith('_other') ? sanitizeInput(val, MAX_OTHER_LEN) : sanitizeInput(val, MAX_TEXT_LEN)
        } else {
          sanitized[key] = val
        }
      }
      await onSubmit(sanitized)
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 3500)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative">
      {/* Confetti overlay */}
      {showConfetti && <Confetti />}

      {/* Mascot popup - appears on first visit to a question (fade in 0.3s, fade out 0.3s) */}
      <AnimatePresence>
        {popupMascot && (
          <motion.div
            key="mascot-popup"
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <img
              src={popupMascot}
              alt="Mascot"
              className="max-w-[70vw] max-h-[80vh] object-contain drop-shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress bar with section markers */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-gray-500">
            {current + 1} / {questions.length}
          </span>
          <span className="text-xs font-bold text-ec-navy">{Math.round(progressPercent)}% selesai</span>
        </div>
        <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className={`h-full bg-gradient-to-r ${theme.bar} rounded-full`}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
          {/* Section milestone dots */}
          {questions.map((_, i) => {
            const sectionStart = i === 0 || questions[i].section !== questions[i - 1].section
            if (!sectionStart) return null
            return (
              <div
                key={`dot-${i}`}
                className={`absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full ${
                  i <= current ? 'bg-white' : 'bg-gray-300'
                }`}
                style={{ left: `${((i + 1) / questions.length) * 100}%`, marginLeft: '-3px' }}
              />
            )
          })}
        </div>
        {/* Section label */}
        <div className="flex items-center gap-1.5 mt-2">
          <span className="text-sm">{theme.emoji}</span>
          <span className={`text-xs font-bold ${theme.accent}`}>{q.section}</span>
        </div>
      </div>

      {/* Section completion toast */}
      <AnimatePresence>
        {showSectionComplete && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute top-0 left-1/2 -translate-x-1/2 z-10"
          >
            <div className="bg-white shadow-lg rounded-xl px-4 py-2 border border-gray-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-medium text-gray-700">Nice! lanjut ya 🎯</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Random mascots - left */}
      <div className="hidden lg:block absolute -left-14 top-1/3" style={{ width: 90, height: 90 }}>
        <motion.img
          key={`left-${current}`}
          src={mascots.left}
          alt="Mascot"
          initial={{ opacity: 0, scale: 0.5, x: -30 }}
          animate={{ opacity: 0.85, scale: 1, x: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full h-full object-contain drop-shadow-lg"
          style={{ animation: 'float 3s ease-in-out infinite' }}
        />
      </div>

      {/* Random mascots - right */}
      <div className="hidden lg:block absolute -right-14 top-2/3" style={{ width: 90, height: 90 }}>
        <motion.img
          key={`right-${current}`}
          src={mascots.right}
          alt="Mascot"
          initial={{ opacity: 0, scale: 0.5, x: 30 }}
          animate={{ opacity: 0.85, scale: 1, x: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full h-full object-contain drop-shadow-lg"
          style={{ animation: 'float 3.5s ease-in-out infinite 0.5s' }}
        />
      </div>

      {/* Question card */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
        <div className={`h-1.5 bg-gradient-to-r ${theme.bar}`} />

        <div key={current}>
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`p-6 sm:p-8 ${theme.bg}`}
          >
            {/* Hint / Required label */}
            <div className="mb-3 flex items-center gap-2">
              {q.hint && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold">
                  {q.hint}
                </span>
              )}
              {q.required && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-50 text-red-600 text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  Wajib
                </span>
              )}
              {!q.required && !q.hint && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-50 text-gray-500 text-xs font-medium">
                  Opsional
                </span>
              )}
            </div>

            {/* Question text */}
            <p className="text-lg sm:text-xl font-bold text-gray-900 mb-6 leading-snug">
              {q.text}
            </p>

            {/* Radio options */}
            {q.type === 'radio' && q.options && (
              <div className="space-y-2.5" role="radiogroup" aria-label={q.text}>
                {q.options.map((opt, idx) => {
                  const selected = answers[q.id] === opt
                  const emoji = q.emoji?.[idx] || ''
                  return (
                    <motion.button
                      key={opt}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setSingleAnswer(opt)}
                      whileTap={{ scale: 0.97 }}
                      animate={selected ? { scale: [1, 1.02, 1] } : {}}
                      transition={{ duration: 0.2 }}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border-2 transition-all flex items-center gap-3 ${
                        selected
                          ? 'border-ec-navy bg-ec-navy-soft text-ec-navy font-semibold shadow-sm'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-ec-navy-light/50 hover:bg-gray-50 cursor-pointer'
                      }`}
                    >
                      {emoji && (
                        <span className={`text-xl flex-shrink-0 ${selected ? '' : 'grayscale-[30%] opacity-70'}`}>
                          {emoji}
                        </span>
                      )}
                      <span className="flex-1">{opt}</span>
                      {selected && (
                        <motion.svg
                          initial={{ scale: 0, rotate: -90 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                          className="w-5 h-5 text-ec-navy flex-shrink-0"
                          fill="none" viewBox="0 0 24 24" stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </motion.svg>
                      )}
                    </motion.button>
                  )
                })}
              </div>
            )}

            {/* Checkbox options */}
            {q.type === 'checkbox' && q.options && (
              <div className="space-y-2.5" role="group" aria-label={q.text}>
                {q.options.map((opt, idx) => {
                  const selected = (answers[q.id] || '').split('|').includes(opt)
                  const emoji = q.emoji?.[idx] || ''
                  return (
                    <motion.button
                      key={opt}
                      type="button"
                      role="checkbox"
                      aria-checked={selected}
                      onClick={() => toggleCheckbox(opt)}
                      whileTap={{ scale: 0.97 }}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border-2 transition-all flex items-center gap-3 ${
                        selected
                          ? 'border-ec-navy bg-ec-navy-soft text-ec-navy font-semibold shadow-sm'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-ec-navy-light/50 hover:bg-gray-50 cursor-pointer'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                          selected
                            ? 'bg-ec-navy border-ec-navy'
                            : 'border-gray-300 bg-white'
                        }`}
                      >
                        {selected && (
                          <motion.svg
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                            className="w-3 h-3 text-white"
                            fill="none" viewBox="0 0 24 24" stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </motion.svg>
                        )}
                      </span>
                      {emoji && (
                        <span className={`text-lg flex-shrink-0 ${selected ? '' : 'grayscale-[30%] opacity-70'}`}>
                          {emoji}
                        </span>
                      )}
                      <span className="flex-1">{opt}</span>
                    </motion.button>
                  )
                })}
              </div>
            )}

            {/* Conditional "other" input */}
            <AnimatePresence>
              {isOtherSelected() && q.otherLabel && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -10 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="mt-4 overflow-hidden"
                >
                  <label className="text-xs font-medium text-gray-500 mb-1.5 block">
                    ✍️ Tuliskan detailnya:
                  </label>
                  <input
                    type="text"
                    value={answers[`${q.id}_other`] || ''}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        [`${q.id}_other`]: sanitizeInput(e.target.value, MAX_OTHER_LEN),
                      }))
                    }
                    maxLength={MAX_OTHER_LEN}
                    className={`${inputClass} border-ec-navy-light/50 bg-ec-navy-soft/30`}
                    placeholder="Tulis di sini..."
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Textarea */}
            {q.type === 'textarea' && (
              <div>
                <textarea
                  rows={4}
                  value={answers[q.id] || ''}
                  onChange={(e) => setSingleAnswer(e.target.value)}
                  maxLength={MAX_TEXT_LEN}
                  className={`${inputClass} resize-none`}
                  placeholder="Tulis jawabanmu di sini... (opsional)"
                />
                <p className="text-right text-xs text-gray-400 mt-1">
                  {(answers[q.id] || '').length}/{MAX_TEXT_LEN}
                </p>
              </div>
            )}

            {/* Text input */}
            {q.type === 'text' && (
              <input
                type="text"
                value={answers[q.id] || ''}
                onChange={(e) => setSingleAnswer(e.target.value)}
                maxLength={MAX_TEXT_LEN}
                className={inputClass}
                placeholder="Tulis jawabanmu..."
              />
            )}
          </motion.div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100 bg-gray-50/80">
          <button
            type="button"
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
            disabled={isFirst}
            className={`flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold transition active:scale-95 ${
              isFirst
                ? 'text-gray-300 cursor-not-allowed'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Prev</span>
          </button>

          <div className="flex-1 mx-3 h-1 bg-gray-200 rounded-full overflow-hidden sm:block hidden">
            <div
              className="h-full bg-gradient-to-r from-gray-400 to-gray-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {!isLast ? (
            <button
              type="button"
              onClick={handleNext}
              disabled={!canProceed}
              className={`flex items-center gap-1.5 px-5 py-3 rounded-xl text-sm font-bold transition active:scale-95 ${
                canProceed
                  ? `bg-gradient-to-r ${theme.bar} text-white shadow-md hover:shadow-lg`
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              disabled={loading}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-ec-red to-ec-red-light text-white shadow-md hover:shadow-lg transition active:scale-95 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                  />
                  Mengirim...
                </>
              ) : (
                <>
                  Selesai 🎉
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Validation hint */}
      {!canProceed && !isLast && (
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-xs text-ec-red font-medium mt-3"
        >
          ⚠️ Pilih jawaban dulu untuk lanjut
        </motion.p>
      )}
    </div>
  )
}
