import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function DropIndicator({ visible }){
  return (
    <AnimatePresence>
      {visible && (
        <motion.div initial={{ opacity: 0, scaleX: 0.8 }} animate={{ opacity: 1, scaleX: 1 }} exit={{ opacity: 0, scaleX: 0.8 }} transition={{ duration: 0.15 }} className="my-2 h-2 rounded-full bg-gradient-to-r from-indigo-500/70 via-sky-400/70 to-emerald-400/70" />
      )}
    </AnimatePresence>
  )
}
