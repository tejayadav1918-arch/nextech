import { services, servicePath } from './services.js'

export const pageSeo = {
  '/': ['NEXTECH GEN | Data Infrastructure and Cloud Solutions', 'Database management, cloud data processing, storage, analytics and migration services from NEXTECH GEN ECOM PVT LTD, Chennai.'],
  '/about': ['About Us | NEXTECH GEN', 'How NEXTECH GEN ECOM PVT LTD approaches database, cloud and data processing work for clients worldwide.'],
  '/services': ['Services | NEXTECH GEN', 'Seven data services: cloud databases, ETL, storage and backup, analytics, hosting, migration and security.'],
  '/contact': ['Contact | NEXTECH GEN', 'Email, call, message or visit NEXTECH GEN ECOM PVT LTD in Choolaimedu, Chennai.'],
  '/get-quote': ['Get a Quote | NEXTECH GEN', 'Tell us about your data project and request a customised quotation.'],
  '/privacy-policy': ['Privacy Policy | NEXTECH GEN', 'How NEXTECH GEN ECOM PVT LTD handles information submitted through this website.'],
  '/terms': ['Terms & Conditions | NEXTECH GEN', 'Terms that apply to use of the NEXTECH GEN website.'],
  ...Object.fromEntries(services.map((s) => [servicePath(s.slug), [`${s.title} | NEXTECH GEN`, s.meta]])),
}
