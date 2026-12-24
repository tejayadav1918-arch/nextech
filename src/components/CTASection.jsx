import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export default function CTASection({ title, text, accent = '#A7F3D0', quoteState }) {
  return (
    <section className="wrap section">
      <Reveal className="relative overflow-hidden rounded-[2.5rem] px-7 py-16 sm:px-14 lg:py-24">
        <div className="absolute inset-0 -z-10" style={{ background: `linear-gradient(120deg, ${accent}, #FFDAB9 55%, #E9D5FF)` }} />
        <div
  aria-hidden="true"
  className="drift absolute right-0 sm:-right-10 -top-12 -z-10 size-56 rounded-full border-[34px] border-paper/70"
/>
        <div aria-hidden="true" className="drift absolute -bottom-10 right-1/4 -z-10 size-28 rotate-12 rounded-3xl bg-teal/40" />
        <h2 className="max-w-3xl">{title}</h2>
        {text && <p className="mt-5 max-w-xl text-lg leading-8">{text}</p>}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link to="/get-quote" state={quoteState} className="btn btn-primary">Get a Quote</Link>
          <Link to="/contact" className="btn btn-ghost">Contact Our Team</Link>
        </div>
      </Reveal>
    </section>
  )
}
