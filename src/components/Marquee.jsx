export default function Marquee({ items, label }) {
  return (
    <div className="marquee overflow-hidden py-2" role="region" aria-label={label}>
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className={`flex flex-wrap gap-4 pr-4 motion-safe:flex-nowrap ${copy ? 'marquee-copy' : ''}`}>
            {items.map((t, i) => (
              <li key={t} className="whitespace-nowrap rounded-full px-7 py-4 font-display text-xl font-bold" style={{ background: ['#A7F3D0', '#FFDAB9', '#E9D5FF', '#D9F99D'][i % 4] }}>{t}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
