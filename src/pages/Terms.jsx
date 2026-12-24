import LegalPage from '../components/LegalPage'

const sections = [
  ['Use of this website', 'The content describes our services for general information. You agree not to misuse the site, attempt unauthorised access or submit unlawful material.'],
  ['Quotations and services', 'Nothing on this website is a binding offer. Scope, pricing, timelines, service levels and data protection terms are set out in a written agreement for each engagement.'],
  ['Intellectual property', 'Text, graphics and design on this site belong to NEXTECH GEN ECOM PVT LTD or are used under licence. Third-party names and marks belong to their owners.'],
  ['External links', 'We are not responsible for the content or practices of third-party websites linked from this site.'],
  ['Liability', 'The website is provided as is. To the extent permitted by law, we are not liable for loss arising from reliance on its general information.'],
  ['Governing law', 'These terms are governed by the laws of India, and courts in Chennai have jurisdiction.'],
]

export default function Terms() {
  return <LegalPage title="Terms & Conditions" intro="These terms apply to your use of this website." sections={sections} />
}
