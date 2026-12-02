import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import blogs from './src/Data/blogData.js'

const PLACEHOLDER = 'https://www.yourdomain.com'

// Static routes for the sitemap. Blog posts are added automatically from blogData.js.
const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/services', priority: '0.9', changefreq: 'monthly' },
  { path: '/services/web-development', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/digital-marketing', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/social-media-marketing', priority: '0.8', changefreq: 'monthly' },
  { path: '/about-us', priority: '0.7', changefreq: 'monthly' },
  { path: '/blog', priority: '0.7', changefreq: 'weekly' },
  { path: '/contact', priority: '0.7', changefreq: 'yearly' },
  ...blogs.map((b) => ({ path: `/blog/${b.slug}`, priority: '0.6', changefreq: 'monthly' })),
]

// Injects the real domain into index.html and emits sitemap.xml + robots.txt at build time.
function seoPlugin(siteUrl) {
  return {
    name: 'wowidea-seo',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    generateBundle() {
      if (siteUrl === PLACEHOLDER) {
        this.warn(`VITE_SITE_URL is not set — canonical URLs, sitemap and robots.txt use ${PLACEHOLDER}. Set it to your real domain.`)
      }
      const today = new Date().toISOString().slice(0, 10)
      const urls = ROUTES.map(
        (r) =>
          `  <url>\n    <loc>${siteUrl}${r.path === '/' ? '/' : r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
      ).join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || PLACEHOLDER).replace(/\/$/, '')
  return {
    plugins: [react(), seoPlugin(siteUrl)],
    build: { target: 'es2020' },
  }
})
