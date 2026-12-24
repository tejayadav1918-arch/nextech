import { useRef } from 'react'
import { useInView } from 'framer-motion'

export default function useScrollReveal(amount = 0.2) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount })
  return [ref, inView]
}
