import LegalPage from '../components/LegalPage'

const sections = [
  ['Information we collect', 'This website does not store what you type into its forms. The details open in WhatsApp or your email app, and we receive them only if you send them. Our hosting provider may also record technical data such as IP address and browser type.'],
  ['How we use it', 'We use it to reply to your enquiry, prepare quotations, deliver agreed services and meet legal obligations. We do not sell personal information.'],
  ['Service providers', 'Messages you send pass through your email provider or WhatsApp. The contact page embeds Google Maps, images are loaded from Unsplash, and WhatsApp links open WhatsApp. Those providers handle data under their own policies.'],
  ['Retention and security', 'We keep enquiry records only as long as needed for the purpose collected or as required by law, and limit access to people who need it. No method of transmission or storage is completely secure.'],
  ['Your choices', 'You may ask to access, correct or delete your personal information, or withdraw consent, by emailing us.'],
  ['Cookies', 'This website does not set its own analytics or advertising cookies. Embedded third-party content may set cookies.'],
]

export default function PrivacyPolicy() {
  return <LegalPage title="Privacy Policy" intro="This policy explains how NEXTECH GEN ECOM PVT LTD handles information collected through this website." sections={sections} />
}
