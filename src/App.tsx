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
      {/* Landing & Done: full width */}
      {step === 'landing' && (
        <AnimatePresence>
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="max-w-5xl mx-auto"
          >
            <LandingPage onStart={() => setStep('biodata')} />
          </motion.div>
        </AnimatePresence>
      )}

      {/* Biodata & Questionnaire: constrained width */}
      {(step === 'biodata' || step === 'questionnaire') && (
        <div className="max-w-2xl mx-auto">
          <StepIndicator current={step === 'biodata' ? 1 : 2} total={2} />
          <AnimatePresence mode="wait">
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
          </AnimatePresence>
        </div>
      )}

      {/* Done: full width centered */}
      {step === 'done' && (
        <div className="max-w-md mx-auto">
          <AnimatePresence>
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-white rounded-2xl shadow-xl p-10 text-center">
                <motion.img
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  src="/maskot/cewe2.png"
                  alt="Mascot"
                  className="w-28 h-28 object-contain mx-auto mb-4"
                />
                <h2 className="text-2xl font-bold text-ec-navy mb-2">
                  Terima Kasih, {biodata?.name}!
                </h2>
                <p className="text-gray-600">
                  Feedback kamu sudah tercatat. Ditunggu kehadirannya di
                  pertemuan selanjutnya!
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}

export default App
