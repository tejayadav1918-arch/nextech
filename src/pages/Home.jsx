import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { BriefcaseBusiness, ChevronLeft, ChevronRight, Cloud, Cpu, Database, Quote, ShieldCheck, TrendingUp } from 'lucide-react'
import SceneBoundary from '../components/three/SceneBoundary'
import SectionHeading from '../components/SectionHeading'
import ServiceBento from '../components/ServiceBento'
import AnimatedCounter from '../components/AnimatedCounter'
import Marquee from '../components/Marquee'
import ProcessSteps from '../components/ProcessSteps'
import CTASection from '../components/CTASection'
import SmartImage from '../components/SmartImage'
import Reveal from '../components/Reveal'
import { highlights, industries, technologies, trademarkNote } from '../data/company'

const reasons = [
  [TrendingUp, 'Scalable Data Infrastructure', 'Designs that add capacity without being rebuilt each time your data grows.', 'lg:col-span-7 bg-mint/70'],
  [Database, 'Reliable Database Management', 'Routine care, monitoring and tested changes for the systems you depend on.', 'lg:col-span-5 bg-peach/70'],
  [Cloud, 'Cloud-Ready Solutions', 'Built for AWS, Azure and Google Cloud.', 'lg:col-span-4 bg-lavender/70'],
  [Cpu, 'Efficient Data Processing', 'Pipelines that do the repetitive work on schedule.', 'lg:col-span-4 bg-lime/70'],
  [ShieldCheck, 'Security-Focused Practices', 'Least-privilege access, encryption and audit trails.', 'lg:col-span-4 border-2 border-teal/50'],
  [BriefcaseBusiness, 'Business-Oriented Technology', 'Each technical choice starts with what your business needs to do.', 'lg:col-span-12 bg-gradient-to-r from-coral/35 to-peach/40'],
]

// Replace with real, approved customer feedback. Keep `sample: true` on anything that is not.


function Hero() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 110])
  return (
    <section ref={ref} className="relative overflow-hidden bg-[radial-gradient(60%_60%_at_80%_30%,#E9D5FF_0%,transparent_70%),radial-gradient(45%_50%_at_60%_90%,#A7F3D0_0%,transparent_70%),radial-gradient(40%_40%_at_0%_0%,#FFDAB9_0%,transparent_70%)] pt-18 pb-16 lg:pb-0">
      <div className="wrap grid w-full min-w-0 grid-cols-1 items-center gap-4 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.05fr_1fr]">
        <motion.div className="relative z-10 w-full min-w-0 py-12" initial="hide" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
          {[
            <p key="l" className="inline-block rounded-full bg-paper/80 px-4 py-2 text-xs font-bold tracking-wider">DATA INFRASTRUCTURE &amp; CLOUD SOLUTIONS</p>,
            <h1 key="h" className="mt-6 lg:!text-[clamp(3rem,4.6vw,4.4rem)]">Transforming Data Into Intelligent Business Infrastructure.</h1>,
            <p key="p" className="lead mt-6">We help businesses manage, process, integrate, and optimize their data through reliable cloud and database solutions built for modern business needs.</p>,
            <div key="b" className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/services" className="btn btn-primary">Explore Our Services</Link>
              <Link to="/get-quote" className="btn btn-ghost">Discuss Your Project</Link>
            </div>,
          ].map((child) => (
            <motion.div key={child.key} variants={{ hide: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0 } }}>{child}</motion.div>
          ))}
        </motion.div>
        <motion.div style={{ y }} className="relative h-[380px] sm:h-[480px] lg:h-[640px]">
          <SceneBoundary />
          <p className="glass drift absolute bottom-6 left-1/2 w-max -translate-x-1/2 rounded-full px-5 py-3 text-xs font-bold tracking-wider lg:bottom-12">DATA • CLOUD • INTELLIGENCE</p>
        </motion.div>
      </div>
    </section>
  )
}


export default function Home() {
  return (
    <>
      <Hero />

      <section className="wrap section grid items-center gap-14 lg:grid-cols-2">
        <div className="relative pb-16 pr-8 sm:pr-20">
          <SmartImage id="photo-1519389950473-47ba0277781c" alt="Technology team working together on laptops" className="aspect-[4/5] rounded-t-full rounded-b-3xl" />
          <SmartImage id="photo-1639322537228-f710d846310a" alt="Abstract arrangement of connected blocks" className="!absolute bottom-0 right-0 aspect-square w-1/2 rounded-3xl border-8 border-paper" sizes="300px" />
          <div aria-hidden="true" className="drift absolute -left-4 top-8 size-20 rounded-full bg-lime" />
        </div>
        <div>
          <SectionHeading title="The Future of Business Runs on Better Data." />
          <Reveal>
            <p className="lead mt-6">NEXTECH GEN ECOM PVT LTD is an IT services company in Chennai focused on databases and data processing.</p>
            <p className="lead mt-4">We design and manage database infrastructure, process and store data in the cloud, move it between systems and turn it into reporting you can act on, for clients wherever they operate.</p>
            <Link to="/about" className="btn btn-mint mt-8">About our company</Link>
          </Reveal>
        </div>
      </section>

      <section aria-label="Company highlights" className="bg-gradient-to-r from-mint/60 via-lime/40 to-peach/60">
        <dl className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.1}>
              <dt className="font-bold">{h.label}</dt>
              <dd className="font-display text-6xl font-extrabold tracking-tight"><AnimatedCounter value={h.value} /></dd>
              <dd className="mt-2 max-w-60 text-sm leading-6">{h.note}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="wrap section">
        <SectionHeading title="Seven ways we work with your data" text="Start with one service or combine several into a single project." className="mb-14" />
        <ServiceBento />
      </section>

      <section className="wrap section !pt-0">
        <SectionHeading title="Why choose us" className="mb-12" />
        <ul className="grid gap-4 lg:grid-cols-12">
          {reasons.map(([ReasonIcon, title, text, cls], i) => (
            <Reveal as="li" key={title} delay={(i % 3) * 0.08} className={`rounded-[2rem] p-8 ${cls}`}>
              <ReasonIcon aria-hidden="true" size={30} />
              <h3 className="mt-8 !text-2xl">{title}</h3>
              <p className="mt-3 max-w-md leading-7">{text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="section overflow-hidden !pt-0">
        <div className="wrap"><SectionHeading title="Technology ecosystem" text="The platforms and tools our services are built around." className="mb-10" /></div>
        <Marquee items={technologies.map((t) => t.name)} label="Technologies we work with" />
        <p className="wrap mt-5 text-sm text-soft">{trademarkNote}</p>
      </section>

      <section className="wrap section !pt-0">
        <SectionHeading title="Our process" text="Four stages, in order, with a clear outcome before the next one begins." />
        <ProcessSteps />
      </section>

      <section className="wrap section !pt-0">
        <SectionHeading title="Where this work applies" text="Examples of how our services can be used in different sectors." className="mb-12" />
        <ul className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <li key={ind.name} className={i % 3 === 1 ? 'lg:translate-y-10' : ''}>
              <SmartImage id={ind.image} alt={`${ind.name} setting`} className={`aspect-[4/3] ${i % 2 ? 'rounded-3xl rounded-tr-[5rem]' : 'rounded-3xl rounded-bl-[5rem]'}`} sizes="(min-width:1024px) 33vw, 100vw" />
              <h3 className="mt-5">{ind.name}</h3>
              <p className="mt-2 text-soft">{ind.text}</p>
            </li>
          ))}
        </ul>
      </section>

   
      <CTASection title="Let's Build a Smarter Data Foundation." text="Tell us what your data needs to do. We will suggest a practical way to get there." />
    </>
  )
}
