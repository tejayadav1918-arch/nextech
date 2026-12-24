import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import EnquiryForm from '../components/EnquiryForm'
import SmartImage from '../components/SmartImage'
import { company, telUrl, whatsappUrl } from '../data/company'

const sections = [{
  fields: [
    { name: 'full_name', label: 'Full Name', required: true, autoComplete: 'name' },
    { name: 'email', label: 'Email Address', type: 'email', required: true, autoComplete: 'email' },
    { name: 'phone', label: 'Phone Number', type: 'tel', required: true, autoComplete: 'tel' },
    { name: 'company', label: 'Company Name', autoComplete: 'organization' },
    { name: 'subject', label: 'Subject', required: true, full: true },
    { name: 'message', label: 'Message', type: 'textarea', required: true, full: true },
  ],
}]

const mapQuery = encodeURIComponent('42/170, Nelson Manickam Road, Choolaimedu, Chennai 600094')

export default function Contact() {
  return (
    <>
      <section className="bg-[radial-gradient(50%_80%_at_90%_20%,#FFDAB9,transparent),radial-gradient(50%_80%_at_10%_80%,#A7F3D0,transparent)] pb-16 pt-36">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.3fr_.7fr]">
          <div>
            <h1>Talk to us about your data.</h1>
            <p className="lead mt-6 !text-ink">Write, call or message us. A short description of your systems and goal is enough to start.</p>
          </div>
          <SmartImage eager id="photo-1497366811353-6870744d04b2" alt="Open modern office with desks and daylight" className="aspect-[4/3] rounded-[2rem] rounded-tl-[8rem]" />
        </div>
      </section>

      <div className="wrap section grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <aside className="space-y-4">
          <a href={`mailto:${company.email}`} className="block rounded-3xl bg-lavender/60 p-6"><Mail aria-hidden="true" /><h2 className="mt-3 !text-lg">Email</h2><p className="break-all">{company.email}</p></a>
          <div className="rounded-3xl bg-mint/60 p-6"><Phone aria-hidden="true" /><h2 className="mt-3 !text-lg">Phone</h2>{company.phones.map((p) => <a key={p} href={telUrl(p)} className="block py-1 hover:underline">{p}</a>)}</div>
          <address className="rounded-3xl bg-peach/60 p-6 not-italic"><MapPin aria-hidden="true" /><h2 className="mt-3 !text-lg">Office</h2><p className="leading-7">{company.name}<br />{company.addressLines.map((l) => <span key={l}>{l}<br /></span>)}</p></address>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn btn-mint w-full"><MessageCircle size={18} />Chat on WhatsApp</a>
          <div className="rounded-3xl border-2 border-lime p-6">
            <h2 className="!text-lg">Business enquiries</h2>
            <p className="mt-2 leading-7 text-soft">For proposals and quotations, include the service needed, approximate data volume and your timeline. Services fall under purpose code {company.purposeCode}.</p>
          </div>
        </aside>
        <section aria-labelledby="form-title" className="self-start rounded-[2rem] bg-white p-6 shadow-xl shadow-ink/5 sm:p-10">
          <h2 id="form-title" className="mb-8 !text-3xl">Send a message</h2>
          <EnquiryForm formName="Website contact enquiry" sections={sections} />
        </section>
      </div>

      <section className="wrap pb-24" aria-label="Map">
        <iframe title="Map showing the NEXTECH GEN office in Choolaimedu, Chennai" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[420px] w-full rounded-[2rem] border-0 bg-mint/30" />
        <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noreferrer" className="btn btn-ghost mt-4">Open in Google Maps</a>
      </section>
    </>
  )
}
