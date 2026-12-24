import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'

export default function FAQAccordion({ items, accent = '#A7F3D0' }) {
  const [open, setOpen] = useState(0)
  const id = useId()
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={item.q} className="rounded-2xl border border-ink/10 bg-white transition-colors" style={open === i ? { borderColor: accent, background: `${accent}33` } : undefined}>
          <h3 className="!text-base">
            <button type="button" id={`${id}-b${i}`} aria-expanded={open === i} aria-controls={`${id}-p${i}`} onClick={() => setOpen(open === i ? -1 : i)}
              className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left">
              {item.q}
              <Plus size={20} aria-hidden="true" className={`shrink-0 transition ${open === i ? 'rotate-45' : ''}`} />
            </button>
          </h3>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <p className="px-5 pb-5 leading-7 text-soft">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
