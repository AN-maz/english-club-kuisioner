import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import IdleMascot from './components/IdleMascot'
import Header from './components/Header'
import FormField from './components/FormField'
import SubmitButton from './components/SubmitButton'

export interface FormData {
  name: string
  program: string
  phone: string
  motivation: string
  englishLevel: string
  activities: string[]
  availability: string
}

function App() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (data: FormData) => {
    setLoading(true)
    // Simulate API call - replace with real endpoint
    console.log('Form submitted:', data)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1500)
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full text-center"
        >
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Terima Kasih!
          </h2>
          <p className="text-gray-600">
            Respon kamu sudah tercatat. Sampai jumpa di English Club!
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <IdleMascot />
        <Header />
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          onSubmit={(e) => {
            e.preventDefault()
            const formData = new FormData(e.currentTarget)
            const data: FormData = {
              name: formData.get('name') as string,
              program: formData.get('program') as string,
              phone: formData.get('phone') as string,
              motivation: formData.get('motivation') as string,
              englishLevel: formData.get('englishLevel') as string,
              activities: (formData.getAll('activities') as string[]),
              availability: formData.get('availability') as string,
            }
            handleSubmit(data)
          }}
          className="space-y-6"
        >
          <div className="bg-white rounded-xl shadow-md p-6 space-y-5">
            <h3 className="font-semibold text-gray-800 text-lg">
              Data Diri
            </h3>
            <FormField
              name="name"
              label="Nama Lengkap"
              type="text"
              placeholder="Tulis nama lengkapmu"
              required
            />
            <FormField
              name="program"
              label="Program Studi / Kelas"
              type="text"
              placeholder="Contoh: Informatika, S1"
              required
            />
            <FormField
              name="phone"
              label="Nomor WhatsApp"
              type="tel"
              placeholder="08xxxxxxxxxx"
              required
            />
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 space-y-5">
            <h3 className="font-semibold text-gray-800 text-lg">
              Pengalaman &amp; Minat
            </h3>
            <FormField
              name="motivation"
              label="Motivasi Bergabung"
              type="textarea"
              placeholder="Ceritakan kenapa kamu tertarik bergabung..."
              required
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Level Bahasa Inggris
              </label>
              <select
                name="englishLevel"
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              >
                <option value="">Pilih level</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Minat / Activity
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  'Debate',
                  'Public Speaking',
                  'Creative Writing',
                  'Language Exchange',
                ].map((activity) => (
                  <label
                    key={activity}
                    className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition"
                  >
                    <input
                      type="checkbox"
                      name="activities"
                      value={activity}
                      className="w-4 h-4 accent-blue-600"
                    />
                    <span className="text-sm text-gray-700">{activity}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ketersediaan
              </label>
              <select
                name="availability"
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              >
                <option value="">Pilih ketersediaan</option>
                <option value="weekday">Weekdays</option>
                <option value="weekend">Weekends</option>
                <option value="both">Both</option>
              </select>
            </div>
          </div>

          <SubmitButton loading={loading} />
        </motion.form>
      </div>
    </div>
  )
}

export default App
