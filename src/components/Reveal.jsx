import { motion } from 'framer-motion'
import useScrollReveal from '../hooks/useScrollReveal'

export default function Reveal({ children, className, delay = 0, y = 24, as = 'div', style }) {
  const [ref, inView] = useScrollReveal()
  const Tag = motion[as]
  return (
    <Tag ref={ref} className={className} style={style} initial={{ opacity: 0, y }} animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </Tag>
  )
}
