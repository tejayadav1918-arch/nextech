import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll } from 'framer-motion'
import { Gauge, Handshake, Lightbulb, Maximize, RefreshCw, ShieldCheck } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SmartImage from '../components/SmartImage'
import CTASection from '../components/CTASection'
import Reveal from '../components/Reveal'
import { company, industries } from '../data/company'

const values = [
  [Lightbulb, 'Innovation', 'Use newer methods when they solve a real problem better.'],
  [ShieldCheck, 'Reliability', 'Systems should behave the same way tomorrow as today.'],
  [Handshake, 'Integrity', 'Say what is possible, what is not and what it involves.'],
  [Maximize, 'Scalability', 'Leave room for more data, users and locations.'],
  [Gauge, 'Efficiency', 'Avoid wasted compute, storage and manual effort.'],
  [RefreshCw, 'Continuous Improvement', 'Measure, review and refine after launch.'],
]

// A narrative of how a data engagement unfolds. It is not a company history.
const story = [
  ['It starts with scattered data', 'Records sit in applications, files and inboxes. Teams copy them by hand and get different answers to the same question.'],
  ['We give it a structure', 'Sources are mapped, a database design is agreed and ownership becomes clear.'],
  ['Then it begins to move on its own', 'Pipelines, backups and monitoring take over the repetitive work.'],
  ['Finally it informs decisions', 'People open a report, trust the figure and get on with the job.'],
]

const differences = [
  ['Focused on data', 'Our services centre on databases, processing and storage, so the work stays specialised.'],
  ['Plain explanations', 'You get options, trade-offs and costs in language your whole team can follow.'],
  ['You keep control', 'Your accounts, your data and written documentation at handover.'],
]

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  return (
    <>
      <section className="bg-gradient-to-b from-peach/70 to-paper pt-36">
        <div className="wrap">
          <h1 className="max-w-5xl">A data services company for businesses that need their numbers to hold up.</h1>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-12">
            <SmartImage eager id="photo-1522071820081-009f0129c71c" alt="Colleagues collaborating around a table with laptops" className="col-span-2 h-72 rounded-[2rem] md:col-span-7 md:h-[28rem]" />
            <SmartImage eager id="photo-1504384308090-c894fdcc538d" alt="Bright modern workspace" className="h-48 rounded-[2rem] rounded-tr-[6rem] md:col-span-3 md:h-[28rem]" sizes="25vw" />
            <div className="grid content-between gap-4 md:col-span-2"><div className="h-full min-h-20 rounded-full bg-lime" /><div className="h-full min-h-20 rounded-3xl bg-lavender" /></div>
          </div>
        </div>
      </section>

      <section className="wrap section grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
        <Reveal>
          <h2>Who we are</h2>
          <p className="mt-6 font-display text-2xl font-semibold leading-relaxed">{company.summary}</p>
        </Reveal>
        <Reveal className="self-end rounded-[2rem] bg-mint/50 p-8">
          <dl className="space-y-5">
            {[['Registered name', company.name], ['Industry', company.industry], ['Based in', 'Chennai, India'], ['Purpose code', company.purposeCode], ['RBI category', company.rbiCategory]].map(([k, v]) => (
              <div key={k}><dt className="text-sm text-soft">{k}</dt><dd className="font-semibold">{v}</dd></div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="bg-lavender/30 section">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading title="Our story" text="The story we want to write with every client, from the first conversation to daily use." />
          </div>
          <div ref={ref} className="relative pl-10">
            <div className="absolute bottom-0 left-2 top-0 w-1 rounded bg-paper" />
            <motion.div style={{ scaleY: scrollYProgress }} className="absolute bottom-0 left-2 top-0 w-1 origin-top rounded bg-teal" />
            <ol className="space-y-16">
              {story.map(([t, d]) => (
                <Reveal as="li" key={t} className="relative">
                  <span aria-hidden="true" className="absolute -left-[2.45rem] top-1 size-5 rounded-full border-4 border-paper bg-coral" />
                  <h3 className="!text-2xl">{t}</h3><p className="mt-3 leading-7 text-soft">{d}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="wrap section grid gap-5 md:grid-cols-2">
        <Reveal className="rounded-[2.5rem] rounded-br-lg bg-mint p-10 lg:p-14">
          <h2>Mission</h2>
          <p className="mt-6 text-lg leading-8">To help businesses manage, process and protect their data through dependable, well-explained cloud and database services.</p>
        </Reveal>
        <Reveal delay={0.12} className="rounded-[2.5rem] rounded-tl-lg bg-peach p-10 md:translate-y-12 lg:p-14">
          <h2>Vision</h2>
          <p className="mt-6 text-lg leading-8">To be a trusted international partner for organisations building their next stage of growth on sound data infrastructure.</p>
        </Reveal>
      </section>

      <section className="wrap section">
        <SectionHeading title="Core values" className="mb-12" />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
          {values.map(([V, t, d], i) => (
            <Reveal as="li" key={t} delay={(i % 3) * 0.08} className="border-t-2 border-ink/10 py-8 pr-8">
              <V aria-hidden="true" className="text-ink" size={30} />
              <h3 className="mt-4">{t}</h3><p className="mt-2 text-soft">{d}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="wrap section !pt-0 grid items-center gap-12 lg:grid-cols-2">
        <SmartImage id="photo-1573164713714-d95e436ab8d6" alt="Engineer reviewing work on a laptop" className="aspect-square rounded-full" />
        <div>
          <SectionHeading title="What makes us different" />
          <ul className="mt-10 space-y-7">
            {differences.map(([t, d]) => <Reveal as="li" key={t}><h3>{t}</h3><p className="mt-2 text-soft">{d}</p></Reveal>)}
          </ul>
        </div>
      </section>

      <section className="section bg-gradient-to-br from-lime/50 to-mint/40">
        <div className="wrap">
          <SectionHeading title="Our technology approach" text="Choices we make on every project, whatever the platform." />
          <div className="mt-12 grid gap-4 lg:grid-cols-4">
            {[['Fit before fashion', 'Pick the engine and cloud service that suit the workload and your team.'], ['Automate the routine', 'Scheduled jobs and monitoring replace manual checks.'], ['Secure by default', 'Limited access and encryption from the first setup.'], ['Document as we go', 'Decisions and recovery steps stay with you.']].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08} className="glass rounded-3xl p-7"><h3>{t}</h3><p className="mt-3 text-[15px] leading-7">{d}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <SectionHeading title="Industries we serve" text="Our services are designed to apply across these sectors." />
        <ul className="mt-10 flex flex-wrap gap-3">
          {industries.map((ind, i) => (
            <li key={ind.name} className="rounded-full px-7 py-4 font-display text-xl font-bold sm:text-3xl" style={{ background: ['#A7F3D0', '#FFDAB9', '#E9D5FF', '#D9F99D'][i % 4] }}>{ind.name}</li>
          ))}
        </ul>
        <Link to="/services" className="btn btn-ghost mt-10">See our services</Link>
      </section>

      <CTASection title="Tell us where your data is today." accent="#E9D5FF" />
    </>
  )
}
