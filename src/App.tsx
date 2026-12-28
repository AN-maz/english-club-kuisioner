import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import LandingPage from './components/LandingPage'
import BiodataForm from './components/BiodataForm'
import QuestionnaireForm from './components/QuestionnaireForm'
import StepIndicator from './components/StepIndicator'
import { submitSurvey } from './lib/api'

type Step = 'landing' | 'biodata' | 'questionnaire' | 'done'

export interface Biodata {
  name: string
  nim: string
  jurusan: string
  angkatan: string
  contactType: 'whatsapp' | 'email'
  contactValue: string
}

export interface QuestionnaireResponse {
  [key: string]: string
}

// Comic-style transition variants
const comicEnter = {
  opacity: 0,
  scale: 0.85,
  x: 60,
  rotate: -2,
}

const comicAnimate = {
  opacity: 1,
  scale: 1,
  x: 0,
  rotate: 0,
}

const comicExit = {
  opacity: 0,
  scale: 0.9,
  x: -50,
  rotate: 2,
}

const comicTransition = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 20,
  mass: 0.8,
}

function App() {
  const [step, setStep] = useState<Step>('landing')
  const [biodata, setBiodata] = useState<Biodata | null>(null)

  const handleBiodataSubmit = (data: Biodata) => {
    setBiodata(data)
    setStep('questionnaire')
  }

  const handleQuestionnaireSubmit = async (data: QuestionnaireResponse) => {
    if (!biodata) return
    await submitSurvey({
      name: biodata.name,
      nim: biodata.nim,
      jurusan: biodata.jurusan,
      angkatan: biodata.angkatan,
      contactType: biodata.contactType,
      contactValue: biodata.contactValue,
      answers: data,
    })
    setStep('done')
  }

  return (
    <div className="min-h-screen py-8 px-4">
      {/* Landing */}
      {step === 'landing' && (
        <AnimatePresence mode="wait">
          <motion.div
            key="landing"
            initial={comicEnter}
            animate={comicAnimate}
            exit={comicExit}
            transition={comicTransition}
            className="max-w-5xl mx-auto"
          >
            <LandingPage onStart={() => setStep('biodata')} />
          </motion.div>
        </AnimatePresence>
      )}

      {/* Biodata */}
      {step === 'biodata' && (
        <AnimatePresence mode="wait">
          <motion.div
            key="biodata"
            initial={comicEnter}
            animate={comicAnimate}
            exit={comicExit}
            transition={comicTransition}
            className="max-w-2xl md:max-w-3xl mx-auto"
          >
            <StepIndicator current={1} total={2} />
            <BiodataForm onSubmit={handleBiodataSubmit} />
          </motion.div>
        </AnimatePresence>
      )}

      {/* Questionnaire */}
      {step === 'questionnaire' && (
        <AnimatePresence mode="wait">
          <motion.div
            key="questionnaire"
            initial={comicEnter}
            animate={comicAnimate}
            exit={comicExit}
            transition={comicTransition}
            className="max-w-2xl md:max-w-3xl mx-auto"
          >
            <StepIndicator current={2} total={2} />
            <QuestionnaireForm onSubmit={handleQuestionnaireSubmit} />
          </motion.div>
        </AnimatePresence>
      )}

      {/* Done */}
     <AnimatePresence mode="wait">
  {step === 'done' && (
    <motion.div
      key="done"
      initial={{ opacity: 0, scale: 0.85, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={comicExit}
      transition={{ ...comicTransition, stiffness: 250, damping: 18 }}
      className="w-full max-w-3xl mx-auto px-4"
    >
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
        {/* Accent strip */}
        <div className="h-2 w-full bg-gradient-to-r from-ec-navy via-ec-red to-ec-navy" />

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Mascot panel */}
          <div className="md:col-span-5 bg-gradient-to-br from-ec-navy to-slate-900 p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-white/5 blur-xl" />
            <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-ec-red/20 blur-xl" />

            <div className="relative mb-4">
              <div className="absolute inset-0 rounded-full bg-white/15 blur-xl scale-75" />
              <motion.img
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                src="/maskot/cewe2.png"
                alt="Mascot"
                className="relative w-36 h-36 md:w-44 md:h-44 object-contain drop-shadow-2xl"
              />
            </div>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-white/10 text-white/90 border border-white/15">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Feedback Terkirim
            </span>
          </div>

          {/* Copy panel */}
          <div className="md:col-span-7 p-8 md:p-10 flex flex-col justify-center text-left space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-ec-red mb-1.5">
                Submission Confirmed
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-ec-navy leading-snug">
                Terima Kasih Banyak, {biodata?.name ?? 'Teman'}!
              </h2>
            </div>

            <div className="space-y-2.5 text-sm md:text-base text-gray-600 leading-relaxed">
              <p>
                Feedback kamu sudah kami terima dengan senang hati. Setiap kata
                yang kamu tulis membantu kami jadi lebih baik—kamu bagian dari
                perubahan ini.
              </p>
              <p className="text-ec-navy font-medium">
                Sampai jumpa di pertemuan berikutnya ya!
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <p className="text-ec-red italic font-medium text-sm">
                With gratitude, English Club
              </p>
              <span className="text-xs text-slate-400">
                Every opinion matters
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )}
</AnimatePresence>

    </div>
  )
}

export default App
