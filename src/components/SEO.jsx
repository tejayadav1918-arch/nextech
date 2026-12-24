import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { pageSeo } from '../data/seo'
import { company } from '../data/company'
import { getService } from '../data/services'

const siteUrl = () => (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/, '')

function setTag(selector, tag, attrs) {
  let el = document.head.querySelector(selector)
  if (!el) el = document.head.appendChild(document.createElement(tag))
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
}

export default function SEO() {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/(.)\/$/, '$1')
    const found = pageSeo[path]
    const [title, description] = found ?? ['Page not found | NEXTECH GEN', 'The page you requested does not exist.']
    const url = siteUrl() + path
    document.title = title
    setTag('meta[name="description"]', 'meta', { name: 'description', content: description })
    setTag('meta[name="robots"]', 'meta', { name: 'robots', content: found ? 'index,follow' : 'noindex' })
    setTag('link[rel="canonical"]', 'link', { rel: 'canonical', href: url })
    for (const [k, v] of Object.entries({ 'og:title': title, 'og:description': description, 'og:url': url, 'og:type': 'website' })) {
      setTag(`meta[property="${k}"]`, 'meta', { property: k, content: v })
    }

    const organization = {
      '@type': 'Organization', name: company.name, url: siteUrl(), email: company.email, telephone: company.phones,
      address: { '@type': 'PostalAddress', streetAddress: company.address.street, addressLocality: company.address.city, postalCode: company.address.postalCode, addressCountry: company.address.country },
    }
    const service = path.startsWith('/services/') && getService(path.split('/')[2])
    const graph = [organization]
    if (service) graph.push({ '@type': 'Service', name: service.title, description: service.meta, url, provider: { '@type': 'Organization', name: company.name } })
    let ld = document.getElementById('ld-json')
    if (!ld) {
      ld = document.head.appendChild(document.createElement('script'))
      ld.id = 'ld-json'
      ld.type = 'application/ld+json'
    }
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
  }, [pathname])
  return null
}
