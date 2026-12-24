// Writes a static HTML file per route (correct title and social tags without JavaScript),
// plus sitemap.xml, robots.txt and a 404 page.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { loadEnv } from 'vite'
import { pageSeo } from '../src/data/seo.js'

const env = loadEnv('production', process.cwd(), 'VITE_')
const site = (env.VITE_SITE_URL || '').replace(/\/$/, '')
if (!site) console.warn('\n[seo] VITE_SITE_URL is not set: skipping sitemap.xml and static canonical URLs.\n')

const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const head = (path, [title, description]) => `<title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    ${site ? `<link rel="canonical" href="${site}${path}" />\n    <meta property="og:url" content="${site}${path}" />` : ''}
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />`

const page = (path, meta) => template.replace(/<!--seo-->[\s\S]*<!--\/seo-->/, () => head(path, meta))

for (const [path, meta] of Object.entries(pageSeo)) {
  const dir = `dist${path === '/' ? '' : path}`
  mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}/index.html`, page(path, meta))
}

writeFileSync('dist/404.html', template.replace(/<!--seo-->[\s\S]*<!--\/seo-->/, '<title>Page not found | NEXTECH GEN</title>\n    <meta name="robots" content="noindex" />'))
if (site) {
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(pageSeo).map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n')}
</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`)
}
