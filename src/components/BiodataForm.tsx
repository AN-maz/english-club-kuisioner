import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Smartphone, Mail, User, BadgeCheck } from 'lucide-react'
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
    'w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-ec-text-muted focus:ring-2 focus:ring-ec-red-light focus:border-ec-red-light outline-none transition'

  const labelClass = 'block text-sm font-medium text-ec-text mb-2'

  return (
    <div>
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ec-navy-soft/60 border border-ec-navy-light/30 text-xs font-medium text-ec-text mb-3">
          <BadgeCheck className="w-3.5 h-3.5 text-ec-red-light" />
          Quest 1: Identitas Player
        </div>
        <h2 className="text-2xl font-bold text-white mb-1">Biodata</h2>
        <p className="text-ec-text-muted text-sm">
          Kenalkan diri kamu dulu
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-6 space-y-5">
          <div>
            <label className={labelClass}>
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4 text-ec-red-light" />
                Nama Lengkap
              </span>
              <span className="text-ec-red ml-1">*</span>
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
              NIM <span className="text-ec-red ml-1">*</span>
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
              Jurusan <span className="text-ec-red ml-1">*</span>
            </label>
            <select
              name="jurusan"
              required
              className={inputClass}
              defaultValue=""
            >
              <option value="" disabled className="bg-ec-navy text-ec-text">
                Pilih jurusan
              </option>
              {jurusanOptions.map((j) => (
                <option key={j} value={j} className="bg-ec-navy text-white">
                  {j}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>
              Angkatan <span className="text-ec-red ml-1">*</span>
            </label>
            <select
              name="angkatan"
              required
              className={inputClass}
              defaultValue=""
            >
              <option value="" disabled className="bg-ec-navy text-ec-text">
                Pilih angkatan
              </option>
              {angkatanOptions.map((a) => (
                <option key={a} value={a} className="bg-ec-navy text-white">
                  {a}
                </option>
              ))}
            </select>
          </div>

          {/* Contact - conditional */}
          <div>
            <label className={labelClass}>
              Kontak <span className="text-ec-red ml-1">*</span>
            </label>
            <div className="flex gap-3 mb-3">
              <button
                type="button"
                onClick={() => setContactType('whatsapp')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition ${
                  contactType === 'whatsapp'
                    ? 'border-ec-red bg-ec-red/20 text-white font-medium'
                    : 'border-white/20 text-ec-text-muted hover:border-white/40'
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
                    ? 'border-ec-red bg-ec-red/20 text-white font-medium'
                    : 'border-white/20 text-ec-text-muted hover:border-white/40'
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
          className="w-full py-4 bg-ec-red text-white font-semibold rounded-xl shadow-lg shadow-ec-red/20 hover:bg-ec-red-light transition-all flex items-center justify-center gap-2"
        >
          Lanjut ke Quest Selanjutnya
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </form>
    </div>
  )
}
