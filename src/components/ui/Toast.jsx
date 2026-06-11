import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, XCircle } from 'lucide-react'

export default function Toast({ message, type = 'success' }) {
  const isSuccess = type === 'success'
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.25 }}
      className={`fixed bottom-8 right-8 z-[200] flex items-center gap-3 px-5 py-3.5
                  bg-[#1a1a26] border rounded-2xl text-sm font-medium shadow-2xl
                  ${isSuccess ? 'border-l-[3px] border-l-green-500 border-white/10' : 'border-l-[3px] border-l-accent border-white/10'}`}
    >
      {isSuccess
        ? <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
        : <XCircle    size={16} className="text-accent flex-shrink-0" />
      }
      {message}
    </motion.div>
  )
}
