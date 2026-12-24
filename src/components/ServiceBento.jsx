import { services } from '../data/services'
import ServiceCard from './ServiceCard'
import Reveal from './Reveal'

// Seven cards in an uneven grid. Index order matches data/services.js.
const layout = [
  ['wide', 'lg:col-span-7'], ['tall', 'lg:col-span-5'],
  ['plain', 'lg:col-span-4'], ['tall', 'lg:col-span-4'], ['plain', 'lg:col-span-4'],
  ['tall', 'lg:col-span-5'], ['wide', 'lg:col-span-7'],
]

export default function ServiceBento() {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
      {services.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08} className={`${layout[i][1]} ${i === 6 ? 'md:col-span-2' : ''}`}>
          <ServiceCard service={s} variant={layout[i][0]} />
        </Reveal>
      ))}
    </ul>
  )
}
