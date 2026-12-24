export const company = {
  name: 'NEXTECH GEN ECOM PVT LTD',
  brand: 'NEXTECH GEN',
  email: 'nextechgenecompvtltd28@gmail.com',
  phones: ['+91 9358373909', '+91 7414073909'],
  whatsapp: '919358373909',
  addressLines: [
    'Shop S2, No.42/170, Nelson Manickam Road,',
    'West Namachivayapuram, Choolaimedu,',
    'Chennai – 600 094, India.',
  ],
  address: {
    street: 'Shop S2, No.42/170, Nelson Manickam Road, West Namachivayapuram, Choolaimedu',
    city: 'Chennai',
    postalCode: '600094',
    country: 'IN',
  },
  industry: 'IT Services',
  purposeCode: 'S0803 – Database, Data Processing Charges',
  rbiCategory: 'Telecommunication, Computer & Information Services',
  summary:
    'NEXTECH GEN ECOM PVT LTD provides database management, cloud data processing, cloud storage, database infrastructure, data analytics, data migration and enterprise data services to clients worldwide.',
}

// Add full profile URLs when the accounts exist. Empty entries are not rendered.
export const socialLinks = { linkedin: '', x: '', facebook: '', instagram: '' }

export const whatsappUrl = (text = 'Hello NEXTECH GEN, I would like to discuss a project.') =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`

export const telUrl = (phone) => `tel:${phone.replace(/\s/g, '')}`

// Homepage highlights. These describe the offering, not achievements.
// A numeric `value` animates as a counter; a string is shown as it is.
export const highlights = [
  { value: 7, label: 'Core service areas', note: 'From database management to data security.' },
  { value: 42, label: 'Data solution features', note: 'Six defined capabilities in each service.' },
  { value: 10, label: 'Technology capabilities', note: 'Databases, clouds, languages and pipelines.' },
  { value: 'Global', label: 'Service focus', note: 'Remote delivery for clients in any market.' },
]

export const technologies = [
  { name: 'SQL', group: 'Query' },
  { name: 'PostgreSQL', group: 'Database' },
  { name: 'MySQL', group: 'Database' },
  { name: 'MongoDB', group: 'Database' },
  { name: 'AWS', group: 'Cloud' },
  { name: 'Microsoft Azure', group: 'Cloud' },
  { name: 'Google Cloud', group: 'Cloud' },
  { name: 'Python', group: 'Processing' },
  { name: 'Power BI', group: 'Analytics' },
  { name: 'ETL Pipelines', group: 'Processing' },
]

export const trademarkNote =
  'Technology names belong to their respective owners. Listing them does not imply certification or partnership.'

export const processSteps = [
  { title: 'Discover', text: 'Understand business requirements.' },
  { title: 'Strategize', text: 'Design the right technical approach.' },
  { title: 'Implement', text: 'Develop and integrate solutions.' },
  { title: 'Optimize', text: 'Improve reliability and scalability.' },
]

export const industries = [
  { name: 'E-commerce', text: 'Order, catalogue and customer data that stays consistent through sales peaks.', image: 'photo-1563013544-824ae1b704d3' },
  { name: 'Financial Services', text: 'Controlled, traceable processing for transaction and reporting data.', image: 'photo-1554224155-6726b3ff858f' },
  { name: 'Retail', text: 'Stock and sales information joined across stores and channels.', image: 'photo-1441986300917-64674bd600d8' },
  { name: 'Logistics', text: 'Shipment, fleet and warehouse events turned into current status.', image: 'photo-1586528116311-ad8dd3c8310d' },
  { name: 'Technology', text: 'Database foundations for software products and platforms.', image: 'photo-1518770660439-4636190af475' },
  { name: 'Enterprise Operations', text: 'Shared, reliable data for finance, HR and operations teams.', image: 'photo-1497366216548-37526070297c' },
]
