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
      {step === 'done' && (
        <AnimatePresence mode="wait">
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={comicExit}
            transition={{ ...comicTransition, stiffness: 250, damping: 18 }}
            className="max-w-md mx-auto"
          >
            <div className="bg-white rounded-2xl shadow-xl p-10 text-center">
              <motion.img
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                src="/maskot/cewe2.png"
                alt="Mascot"
                className="w-32 h-32 object-contain mx-auto mb-5"
              />
              <h2 className="text-2xl font-bold text-ec-navy mb-3">
                Terima Kasih Banyak, {biodata?.name}!
              </h2>
              <p className="text-gray-600 leading-relaxed mb-2">
                Feedback kamu sudah kami terima dengan senang hati.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Setiap kata yang kamu tulis membantu kami jadi
                lebih baik. Kamu bagian dari perubahan ini.
              </p>
              <p className="text-ec-navy font-medium">
                Sampai jumpa di pertemuan berikutnya ya!
              </p>
              <p className="text-ec-red italic font-medium mt-3">
                With gratitude, English Club
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  )
}

export default App
