import { Link } from 'react-router-dom'
import { AtSign, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { company, socialLinks, telUrl } from '../data/company'
import { mainNav } from '../data/navigation'
import { services, servicePath } from '../data/services'
import { Logo } from './Navbar'

// Lucide no longer ships brand logos, so social links use a neutral icon with a text label.
const socialNames = { linkedin: 'LinkedIn', x: 'X', facebook: 'Facebook', instagram: 'Instagram' }

export default function Footer() {
  const socials = Object.entries(socialLinks).filter(([, url]) => url)
  return (
    <footer className="bg-gradient-to-br from-mint/45 via-paper to-lavender/55">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_1fr_1.1fr]">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-6 text-soft">Database, cloud and data processing services.<br />Registered company: <strong className="text-ink">{company.name}</strong></p>
          {socials.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {socials.map(([key, url]) => (
                <li key={key}><a href={url} target="_blank" rel="noreferrer" className="btn btn-ghost">{key === 'x' ? <AtSign size={16} /> : <Globe size={16} />}{socialNames[key]}</a></li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Quick links">
          <h2 className="!text-base">Quick links</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[...mainNav, { label: 'Get a Quote', to: '/get-quote' }].map((l) => <li key={l.to}><Link className="hover:underline" to={l.to}>{l.label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Services">
          <h2 className="!text-base">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => <li key={s.slug}><Link className="hover:underline" to={servicePath(s.slug)}>{s.title}</Link></li>)}
          </ul>
        </nav>
        <address className="space-y-3 text-sm not-italic">
          <h2 className="!text-base">Contact</h2>
          <a className="flex gap-3 break-all hover:underline" href={`mailto:${company.email}`}><Mail size={18} className="shrink-0" />{company.email}</a>
          {company.phones.map((p) => <a key={p} className="flex gap-3 hover:underline" href={telUrl(p)}><Phone size={18} />{p}</a>)}
          <p className="flex gap-3 leading-6"><MapPin size={18} className="mt-1 shrink-0" /><span>{company.addressLines.join(' ')}</span></p>
        </address>
      </div>
      <div className="wrap flex flex-col gap-3 border-t border-ink/10 py-6 pb-24 text-sm text-soft sm:flex-row sm:justify-between sm:pb-6 sm:pr-24">
        <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
        <p className="flex gap-5"><Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link><Link to="/terms" className="hover:underline">Terms &amp; Conditions</Link></p>
      </div>
    </footer>
  )
}
