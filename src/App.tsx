import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import LandingPage from './components/LandingPage'
import BiodataForm from './components/BiodataForm'
import QuestionnaireForm from './components/QuestionnaireForm'
import StepIndicator from './components/StepIndicator'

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

function App() {
  const [step, setStep] = useState<Step>('landing')
  const [biodata, setBiodata] = useState<Biodata | null>(null)

  const handleBiodataSubmit = (data: Biodata) => {
    setBiodata(data)
    setStep('questionnaire')
  }

  const handleQuestionnaireSubmit = (data: QuestionnaireResponse) => {
    console.log('Biodata:', biodata)
    console.log('Questionnaire:', data)
    setStep('done')
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-xl mx-auto">
        {step !== 'landing' && step !== 'done' && (
          <StepIndicator current={step === 'biodata' ? 1 : 2} total={2} />
        )}

        <AnimatePresence mode="wait">
          {step === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <LandingPage onStart={() => setStep('biodata')} />
            </motion.div>
          )}

          {step === 'biodata' && (
            <motion.div
              key="biodata"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
            >
              <BiodataForm onSubmit={handleBiodataSubmit} />
            </motion.div>
          )}

          {step === 'questionnaire' && (
            <motion.div
              key="questionnaire"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
            >
              <QuestionnaireForm onSubmit={handleQuestionnaireSubmit} />
            </motion.div>
          )}

          {step === 'done' && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-10 text-center">
                <motion.img
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  src="/maskot/cewe2.png"
                  alt="Mascot"
                  className="w-32 h-32 object-contain mx-auto mb-4"
                />
                <h2 className="text-2xl font-bold text-white mb-2">
                  Misi Selesai, {biodata?.name}!
                </h2>
                <p className="text-ec-text-muted mb-4">
                  Feedback kamu sudah tercatat. Ditunggu kehadirannya di
                  pertemuan selanjutnya!
                </p>
                <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ec-red/20 border border-ec-red/30 text-sm font-medium text-ec-red-light">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                  +100 XP Earned
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App
