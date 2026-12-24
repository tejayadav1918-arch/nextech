// Building blocks for the seven service pages. Each page picks its own order and variants.
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Tag } from 'lucide-react'
import { getService, PRICING_TEXT } from '../../data/services'
import { technologies, trademarkNote } from '../../data/company'
import SectionHeading from '../SectionHeading'
import SmartImage from '../SmartImage'
import FAQAccordion from '../FAQAccordion'
import ServiceCard from '../ServiceCard'
import CTASection from '../CTASection'
import Reveal from '../Reveal'
import Icon from '../Icon'

export function HeroCopy({ s, center }) {
  return (
    <div className={center ? 'mx-auto max-w-4xl text-center' : ''}>
      <p className={`flex items-center gap-2 font-semibold ${center ? 'justify-center' : ''}`}><Icon name={s.icon} size={20} />{s.title}</p>
      <h1 className="mt-5 lg:!text-[4rem]">{s.headline}</h1>
      <p className={`lead mt-6 !text-ink ${center ? 'mx-auto' : ''}`}>{s.short}</p>
      <div className={`mt-8 flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>
        <Link to="/get-quote" state={{ service: s.title }} className="btn btn-primary">Get a Quote</Link>
        <a href="#features" className="btn btn-ghost">See key features</a>
      </div>
    </div>
  )
}

export function Overview({ s, flip, shape = 'rounded-[3rem]' }) {
  return (
    <section className="wrap section grid items-center gap-12 lg:grid-cols-2">
      <div className={flip ? 'lg:order-2' : ''}>
        <SectionHeading title="Overview" />
        <Reveal><p className="mt-6 text-xl leading-9">{s.overview}</p></Reveal>
      </div>
      <SmartImage id={s.image} alt={s.imageAlt} className={`aspect-[5/4] ${shape}`} />
    </section>
  )
}

const featureLayouts = {
  // equal cards
  grid: { list: 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3', item: () => 'rounded-3xl p-8', tint: (i) => i % 2 === 0 },
  // checkerboard with alternating corners
  mosaic: { list: 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3', item: (i) => `p-8 ${i % 2 ? 'rounded-[3rem] rounded-tl-none' : 'rounded-[3rem] rounded-br-none'}`, tint: (i) => [0, 2, 4].includes(i) },
  // stepped columns
  stagger: { list: 'grid gap-5 md:grid-cols-3 md:pb-16', item: (i) => `rounded-t-full rounded-b-3xl px-8 pb-10 pt-16 text-center ${i % 3 === 1 ? 'md:translate-y-10' : ''}`, tint: () => true },
  // two big, four small
  bento: { list: 'grid gap-4 md:grid-cols-4', item: (i) => `rounded-3xl p-8 ${i === 0 || i === 5 ? 'md:col-span-2' : ''}`, tint: (i) => i === 0 || i === 5 || i === 2 },
  // ruled rows
  rows: { list: 'grid gap-x-12 md:grid-cols-2', item: () => 'flex gap-5 border-b-2 py-7', tint: () => false },
}

export function Features({ s, variant = 'grid', title = 'Key features' }) {
  const layout = featureLayouts[variant]
  return (
    <section id="features" className="wrap section scroll-mt-10 !pt-0">
      <SectionHeading title={title} className="mb-12" />
      <ul className={layout.list}>
        {s.features.map((f, i) => (
          <Reveal as="li" key={f.title} delay={(i % 3) * 0.07} className={layout.item(i)}
            style={{ background: variant === 'rows' ? 'transparent' : layout.tint(i) ? `${s.accent}66` : '#fff', borderColor: s.accent }}>
            <div className={variant === 'rows' ? 'contents' : ''}>
              <span aria-hidden="true" className={`block size-4 shrink-0 rounded-full ${variant === 'stagger' ? 'mx-auto' : ''}`} style={{ background: s.accent, boxShadow: `0 0 0 8px ${s.accent}55` }} />
              <div className={variant === 'rows' ? '' : 'mt-6'}><h3>{f.title}</h3><p className="mt-2 leading-7">{f.text}</p></div>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

export function Process({ s, variant = 'cards' }) {
  const num = (i) => <span className="grid size-12 shrink-0 place-items-center rounded-full font-display font-extrabold" style={{ background: s.accent }}>{i + 1}</span>
  const vertical = variant === 'timeline' || variant === 'zigzag'
  return (
    <section className="section" style={{ background: `${s.accent}30` }}>
      <div className={`wrap ${variant === 'timeline' ? 'grid gap-12 lg:grid-cols-2' : ''}`}>
        <SectionHeading title="How we deliver it" className={vertical ? '' : 'mb-12'} />
        <ol className={{
          cards: 'grid gap-4 sm:grid-cols-2 lg:grid-cols-4',
          timeline: 'space-y-6',
          zigzag: 'mx-auto mt-12 max-w-3xl space-y-4',
          stairs: 'grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-4',
        }[variant]}>
          {s.steps.map((st, i) => (
            <Reveal as="li" key={st.title} delay={i * 0.1}
              className={`rounded-3xl bg-paper p-7 ${vertical ? 'flex gap-5' : ''} ${variant === 'zigzag' ? (i % 2 ? 'sm:ml-24' : 'sm:mr-24') : ''}`}>
              <div style={variant === 'stairs' ? { paddingBottom: `${i * 2.25}rem` } : undefined} className={vertical ? 'contents' : ''}>
                {num(i)}
                <div className={vertical ? '' : 'mt-6'}><h3>{st.title}</h3><p className="mt-2 text-soft">{st.text}</p></div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Benefits({ s, variant = 'list' }) {
  return (
    <section className="wrap section">
      {variant === 'big' ? (
        <>
          <SectionHeading title="Business benefits" className="mb-10" />
          <ul>{s.benefits.map((b, i) => (
            <Reveal as="li" key={b} className="border-t-2 border-ink/10 py-6 font-display text-2xl font-bold sm:text-4xl">
              <span className="block" style={{ paddingLeft: `${i * 4}%` }}>{b}</span>
            </Reveal>
          ))}</ul>
        </>
      ) : (
        <div className={variant === 'panel' ? 'rounded-[2.5rem] p-8 sm:p-14' : 'grid gap-10 lg:grid-cols-2'} style={variant === 'panel' ? { background: `linear-gradient(130deg, ${s.accent}90, #FFFDF8)` } : undefined}>
          <SectionHeading title="Business benefits" />
          <ul className={`grid gap-4 ${variant === 'panel' ? 'mt-10 sm:grid-cols-2' : ''}`}>
            {s.benefits.map((b) => (
              <Reveal as="li" key={b} className="flex items-center gap-4 rounded-2xl bg-white p-5 font-semibold shadow-sm">
                <span className="grid size-9 shrink-0 place-items-center rounded-full" style={{ background: s.accent }}><Check size={18} aria-hidden="true" /></span>{b}
              </Reveal>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export function TechStrip({ s }) {
  return (
    <section className="wrap">
      <SectionHeading title="Relevant technologies" />
      <ul className="mt-8 flex flex-wrap gap-3">
        {s.tech.filter((t) => technologies.some((x) => x.name === t)).map((t) => (
          <li key={t} className="rounded-full border-2 bg-white px-6 py-3 font-semibold" style={{ borderColor: s.accent }}>{t}</li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-soft">{trademarkNote}</p>
    </section>
  )
}

export function Pricing({ s }) {
  return (
    <section className="wrap section">
      <Reveal className="flex flex-col gap-6 rounded-[2rem] border-2 border-dashed p-8 md:flex-row md:items-center md:p-10" >
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl" style={{ background: s.accent }}><Tag aria-hidden="true" /></span>
        <div className="flex-1"><h2 className="!text-2xl">Pricing information</h2><p className="mt-2 max-w-2xl leading-7">{PRICING_TEXT}</p></div>
        <Link to="/get-quote" state={{ service: s.title }} className="btn btn-mint">Request a quotation <ArrowRight size={16} /></Link>
      </Reveal>
    </section>
  )
}

export function Closing({ s }) {
  return (
    <>
      <section className="wrap grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
        <SectionHeading title="Questions about this service" />
        <FAQAccordion items={s.faqs} accent={s.accent} />
      </section>
      <section className="wrap section !pb-0">
        <SectionHeading title="Related services" className="mb-10" />
        <ul className="grid gap-5 md:grid-cols-3">{s.related.map((slug) => <li key={slug}><ServiceCard service={getService(slug)} /></li>)}</ul>
        <Link to="/services" className="btn btn-ghost mt-8">View all services</Link>
      </section>
      <CTASection title={`Ready to talk about ${s.title.toLowerCase()}?`} text="Share your requirements and we will prepare a customized quotation." accent={s.accent} quoteState={{ service: s.title }} />
    </>
  )
}
