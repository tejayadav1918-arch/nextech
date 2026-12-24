import { useEffect, useState } from 'react'
import { animate, useReducedMotion } from 'framer-motion'
import useScrollReveal from '../hooks/useScrollReveal'

export default function AnimatedCounter({ value }) {
  const [ref, inView] = useScrollReveal(0.5)
  const reduced = useReducedMotion()
  const numeric = typeof value === 'number'
  const [shown, setShown] = useState(numeric ? 0 : value)

  useEffect(() => {
    if (!numeric || !inView) return
    const controls = animate(0, value, { duration: reduced ? 0 : 1.4, onUpdate: (v) => setShown(Math.round(v)) })
    return () => controls.stop()
  }, [inView, numeric, value, reduced])

  return <span ref={ref} className="tabular-nums">{shown}</span>
}
