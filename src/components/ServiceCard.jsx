import { Link } from 'react-router-dom'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { servicePath } from '../data/services'
import Icon from './Icon'

const MotionLink = motion.create(Link)

/** variant: 'tall' (filled accent), 'wide' (side by side) or 'plain' (tinted outline). */
export default function ServiceCard({ service, variant = 'plain', className = '' }) {
  const reduced = useReducedMotion()
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })

  const move = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8)
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8)
  }
  const reset = () => { rx.set(0); ry.set(0) }

  const background = {
    tall: `linear-gradient(165deg, ${service.accent}, ${service.accent}99)`,
    wide: `linear-gradient(100deg, ${service.accent}80, #FFFDF8 75%)`,
    plain: '#fff',
  }[variant]

  return (
    <MotionLink to={servicePath(service.slug)} onPointerMove={move} onPointerLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900, background, borderColor: service.accent }}
      whileHover={reduced ? undefined : { y: -8 }}
      className={`tilt group flex h-full gap-6 rounded-[2rem] border-2 p-7 hover:shadow-2xl hover:shadow-ink/10 ${variant === 'wide' ? 'flex-col sm:flex-row sm:items-center' : 'flex-col'} ${className}`}>
      <span className="grid size-14 shrink-0 place-items-center rounded-2xl" style={{ background: variant === 'tall' ? '#FFFDF8' : service.accent }}>
        <Icon name={service.icon} size={26} />
      </span>
      <span className="flex-1">
        <h3>{service.title}</h3>
        <span className="mt-2.5 block text-[15px] leading-7">{service.short}</span>
      </span>
      <span className={`flex items-center gap-2 text-sm font-semibold ${variant === 'wide' ? '' : 'mt-auto'}`}>
        <span className="sr-only">View service</span>
        <span className="grid size-11 place-items-center rounded-full border border-ink/20 transition group-hover:translate-x-2 group-hover:bg-paper"><ArrowRight size={18} aria-hidden="true" /></span>
      </span>
    </MotionLink>
  )
}
