import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import ServiceBento from '../components/ServiceBento'
import ProcessSteps from '../components/ProcessSteps'
import FAQAccordion from '../components/FAQAccordion'
import CTASection from '../components/CTASection'
import SmartImage from '../components/SmartImage'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { technologies, trademarkNote } from '../data/company'
import { services, servicePath, PRICING_TEXT } from '../data/services'

const faqs = [
  { q: 'Which service should we start with?', a: 'Describe the problem rather than the service. We will suggest where to begin, often with a short assessment.' },
  { q: 'Can services be combined?', a: 'Yes. A migration, for example, usually involves processing, security and backup work too.' },
  { q: 'How is pricing decided?', a: PRICING_TEXT },
  { q: 'Do you work with clients outside India?', a: 'Yes. Our services are delivered remotely, with working hours and communication agreed per project.' },
  { q: 'What do you need from us to prepare a quote?', a: 'The systems involved, approximate data volume, your goal and any deadline.' },
]

const groups = ['Database', 'Cloud', 'Processing', 'Query', 'Analytics']

export default function Services() {
  return (
    <>
      <section className="wrap grid items-end gap-10 pt-36 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          <h1>Technology Services Built Around Your Data.</h1>
          <ul className="mt-10 flex flex-wrap gap-3">
            {services.map((s) => (
              <li key={s.slug}><Link to={servicePath(s.slug)} className="btn !px-4" style={{ background: s.accent }}><Icon name={s.icon} size={17} />{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <SmartImage eager id="photo-1488590528505-98d2b5aba04b" alt="Laptop on a desk showing program code" className="aspect-[3/4] max-h-[30rem] w-full rounded-t-[12rem] rounded-b-3xl" />
      </section>

      <section className="wrap section">
        <SectionHeading title="From storage to insight" text="Data has to be kept, moved, shaped, protected and read. Each service covers one part of that journey, and they are designed to connect." className="mb-14" />
        <ServiceBento />
      </section>

      <section className="section bg-mint/30">
        <div className="wrap">
          <SectionHeading title="Technology ecosystem" text={trademarkNote} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {groups.map((g, i) => (
              <Reveal key={g} delay={i * 0.07} className="rounded-3xl bg-paper p-6">
                <h3>{g}</h3>
                <ul className="mt-4 space-y-2">{technologies.filter((t) => t.group === g).map((t) => <li key={t.name} className="rounded-xl bg-lavender/50 px-3 py-2 text-sm font-medium">{t.name}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section"><SectionHeading title="How a project runs" /><ProcessSteps /></section>

      <section className="wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <SectionHeading title="Common questions" />
        <FAQAccordion items={faqs} />
      </section>

      <CTASection title="Not sure which service fits?" text="Describe the problem and we will point you to the right starting place." accent="#D9F99D" />
    </>
  )
}
