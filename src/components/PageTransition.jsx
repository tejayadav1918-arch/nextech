import { motion } from 'framer-motion'

export default function PageTransition({ children }) {
  return (
    <motion.main id="main" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }} className="min-h-screen">
      {children}
    </motion.main>
  )
}
