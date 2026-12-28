import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Smartphone, Mail, User } from 'lucide-react'
import type { Biodata } from '../App'

interface Props {
  onSubmit: (data: Biodata) => void
}

const jurusanOptions = [
  'Teknik Informatika',
  'Teknik Industri',
  'DKV',
  'Bisnis Digital',
  'Manajemen Retail',
]

const angkatanOptions = ['2022', '2023', '2024', '2025', '2026']

export default function BiodataForm({ onSubmit }: Props) {
  const [contactType, setContactType] = useState<'whatsapp' | 'email'>('whatsapp')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    onSubmit({
      name: fd.get('name') as string,
      nim: fd.get('nim') as string,
      jurusan: fd.get('jurusan') as string,
      angkatan: fd.get('angkatan') as string,
      contactType,
      contactValue: fd.get('contactValue') as string,
    })
  }

  const inputClass =
    'w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ec-navy-light focus:border-ec-navy-light outline-none transition text-gray-800 placeholder-gray-400'

  const labelClass = 'block text-sm font-medium text-gray-700 mb-2'

  return (
    <div>
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ec-navy-soft text-ec-navy text-xs font-medium mb-3">
          <User className="w-3.5 h-3.5" />
          Langkah 1: Biodata
        </div>
        <h2 className="text-2xl font-bold text-ec-navy mb-1">Biodata</h2>
        <p className="text-gray-500 text-sm">
          Kenalkan diri kamu dulu ya
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl shadow-md p-6 space-y-5">
          <div>
            <label className={labelClass}>
              Nama Lengkap <span className="text-ec-red">*</span>
            </label>
            <input
              name="name"
              type="text"
              required
              placeholder="Tulis nama lengkapmu"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              NIM <span className="text-ec-red">*</span>
            </label>
            <input
              name="nim"
              type="text"
              required
              placeholder="Contoh: 2312345678"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              Jurusan <span className="text-ec-red">*</span>
            </label>
            <select
              name="jurusan"
              required
              className={inputClass}
              defaultValue=""
            >
              <option value="" disabled>
                Pilih jurusan
              </option>
              {jurusanOptions.map((j) => (
                <option key={j} value={j}>
                  {j}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>
              Angkatan <span className="text-ec-red">*</span>
            </label>
            <select
              name="angkatan"
              required
              className={inputClass}
              defaultValue=""
            >
              <option value="" disabled>
                Pilih angkatan
              </option>
              {angkatanOptions.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          {/* Contact - conditional */}
          <div>
            <label className={labelClass}>
              Kontak <span className="text-ec-red">*</span>
            </label>
            <div className="flex gap-3 mb-3">
              <button
                type="button"
                onClick={() => setContactType('whatsapp')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition ${
                  contactType === 'whatsapp'
                    ? 'border-ec-navy bg-ec-navy-soft text-ec-navy font-medium'
                    : 'border-gray-200 text-gray-500 hover:border-gray-300'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                WhatsApp
              </button>
              <button
                type="button"
                onClick={() => setContactType('email')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition ${
                  contactType === 'email'
                    ? 'border-ec-navy bg-ec-navy-soft text-ec-navy font-medium'
                    : 'border-gray-200 text-gray-500 hover:border-gray-300'
                }`}
              >
                <Mail className="w-4 h-4" />
                Email
              </button>
            </div>

            <motion.input
              key={contactType}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              name="contactValue"
              type={contactType === 'whatsapp' ? 'tel' : 'email'}
              required
              placeholder={
                contactType === 'whatsapp'
                  ? '08xxxxxxxxxx'
                  : 'nama@domain.com'
              }
              className={inputClass}
            />
          </div>
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 bg-ec-navy text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          Lanjut ke Kuisioner
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </form>
    </div>
  )
}
