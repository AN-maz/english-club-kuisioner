import { motion } from 'framer-motion'
import { Send, Loader2 } from 'lucide-react'

export default function SubmitButton({ loading }: { loading: boolean }) {
  return (
    <motion.button
      type="submit"
      disabled={loading}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="w-full py-4 bg-gradient-to-r from-red-600 to-blue-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {loading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          Mengirim...
        </>
      ) : (
        <>
          <Send className="w-5 h-5" />
          Kirim Jawaban
        </>
      )}
    </motion.button>
  )
}
