import { useLocation } from 'react-router-dom'
import EnquiryForm from '../components/EnquiryForm'
import { PRICING_TEXT, services } from '../data/services'

const sections = [
  { title: 'Personal Information', fields: [
    { name: 'full_name', label: 'Full Name', required: true, autoComplete: 'name' },
    { name: 'email', label: 'Business Email', type: 'email', required: true, autoComplete: 'email' },
    { name: 'phone', label: 'Contact Number', type: 'tel', required: true, autoComplete: 'tel' },
  ] },
  { title: 'Company Information', fields: [
    { name: 'company', label: 'Company Name', required: true, autoComplete: 'organization' },
    { name: 'country', label: 'Country', required: true, autoComplete: 'country-name' },
  ] },
  { title: 'Required Services', fields: [
    { name: 'service', label: 'Required Service', type: 'select', required: true, full: true, options: services.map((s) => s.title) },
  ] },
  { title: 'Project Details', fields: [
    { name: 'description', label: 'Project Description', type: 'textarea', required: true, full: true },
    { name: 'volume', label: 'Estimated Data Volume', type: 'select', options: ['Under 100 GB', '100 GB to 1 TB', '1 TB to 10 TB', 'Over 10 TB', 'Not sure yet'] },
    { name: 'contact_method', label: 'Preferred Contact Method', type: 'select', required: true, options: ['Email', 'Phone', 'WhatsApp'] },
  ] },
  { title: 'Additional Information', fields: [
    { name: 'additional', label: 'Additional Requirements', type: 'textarea', full: true },
  ] },
]

export default function GetQuote() {
  const { state } = useLocation()
  return (
    <div className="bg-gradient-to-b from-lavender/60 via-paper to-paper pb-24 pt-36">
      <div className="wrap grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h1 className="!text-5xl">Request a quotation.</h1>
          <p className="lead mt-6">{PRICING_TEXT}</p>
          <div aria-hidden="true" className="mt-12 hidden gap-3 lg:flex">
            <span className="drift size-24 rounded-full bg-mint" /><span className="drift size-24 rounded-3xl bg-peach" /><span className="drift size-24 rounded-full border-[18px] border-lime" />
          </div>
        </div>
        <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-ink/5 sm:p-10">
          <EnquiryForm formName="Quotation request" sections={sections} defaultValues={{ service: state?.service ?? '' }} />
        </div>
      </div>
    </div>
  )
}
