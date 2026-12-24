import { company } from '../data/company'

export default function LegalPage({ title, intro, sections }) {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-36">
      <h1 className="!text-5xl">{title}</h1>
      <p className="lead mt-6">{intro}</p>
      {sections.map(([h, p]) => (
        <section key={h} className="mt-10"><h2 className="!text-2xl">{h}</h2><p className="mt-3 leading-8">{p}</p></section>
      ))}
      <section className="mt-10 rounded-3xl bg-mint/40 p-7">
        <h2 className="!text-2xl">Contact</h2>
        <p className="mt-3 leading-7">{company.name}, {company.addressLines.join(' ')}<br />Email: <a className="break-all underline" href={`mailto:${company.email}`}>{company.email}</a></p>
      </section>
    </article>
  )
}
