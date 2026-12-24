import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export default function ScrollToTop() {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > 600))
  return (
    <AnimatePresence>
      {show && (
        <motion.button type="button" aria-label="Scroll to top" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}
          onClick={() => window.scrollTo({ top: 0 })}
          className="fixed bottom-24 right-6 z-40 grid size-12 place-items-center rounded-full border border-ink/15 bg-paper shadow-lg">
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
