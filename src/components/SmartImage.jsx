import { useState } from 'react'
import { motion } from 'framer-motion'
import useScrollReveal from '../hooks/useScrollReveal'

const url = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72`

/** Responsive Unsplash image with a reveal, and a pastel fallback if it cannot load. */
export default function SmartImage({ id, alt, className = '', sizes = '(min-width:1024px) 50vw, 100vw', eager = false }) {
  const [failed, setFailed] = useState(false)
  const [ref, inView] = useScrollReveal(0.1)
  return (
    <div ref={ref} className={`relative overflow-hidden bg-gradient-to-br from-mint via-lavender to-peach ${className}`}>
      {failed ? (
        <svg role="img" aria-label={alt} viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          {[96, 74, 52].map((y, i) => (
            <ellipse key={y} cx="100" cy={y} rx="48" ry="16" fill={['#E9D5FF', '#FFDAB9', '#2DD4BF'][i]} stroke="#FFFDF8" strokeWidth="3" />
          ))}
        </svg>
      ) : (
        <motion.img
          src={url(id, 1200)} srcSet={[480, 800, 1200, 1600].map((w) => `${url(id, w)} ${w}w`).join(', ')} sizes={sizes}
          alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ scale: 1.12, opacity: 0 }} animate={inView ? { scale: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      )}
    </div>
  )
}
