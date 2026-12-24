import { motion } from 'framer-motion'
import { processSteps } from '../data/company'
import useScrollReveal from '../hooks/useScrollReveal'
import Reveal from './Reveal'

const colors = ['#A7F3D0', '#FFDAB9', '#E9D5FF', '#D9F99D']

export default function ProcessSteps() {
  const [ref, inView] = useScrollReveal(0.3)
  return (
    <div ref={ref} className="relative mt-14">
      <motion.div aria-hidden="true" className="absolute left-0 right-0 top-8 hidden h-1 origin-left rounded bg-gradient-to-r from-mint via-peach to-lavender lg:block"
        initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : undefined} transition={{ duration: 1.4 }} />
      <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.18}>
            <span className="grid size-16 place-items-center rounded-full border-4 border-paper font-display text-xl font-extrabold" style={{ background: colors[i] }}>0{i + 1}</span>
            <h3 className="mt-5 !text-2xl">{s.title}</h3>
            <p className="mt-2 text-soft">{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}
