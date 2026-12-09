import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const LAUNCH = process.env.INGRID_LAUNCH === '1'
const B = LAUNCH ? '/' : '/ingrid-transport-preview/'
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.mjs')).href)
let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
html = html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`)
// inline the stylesheet (one request less, faster LCP)
html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (m, href) => {
  const f = path.join(dist, href.slice(B.length))
  return `<style>${fs.readFileSync(f, 'utf8')}</style>`
})
const IM = JSON.parse(fs.readFileSync(path.join(root, 'src/data/images.json'), 'utf8')).hero
const ss = IM.ws.map((w) => `${B}img/hero-${w}.avif ${w}w`).join(', ')
html = html.replace('<!--HERO_PRELOAD-->', `<link rel="preload" as="image" type="image/avif" imagesrcset="${ss}" imagesizes="100vw" fetchpriority="high" />`)
if (LAUNCH) {
  const ORIGIN = 'https://ingridtransport.ca/' // Cloudflare Pages project ingridtransport (apex + www custom domains)
  html = html.split('https://itrapidsupport.github.io/ingrid-transport-preview/').join(ORIGIN)
  html = html.replace('<meta name="robots" content="noindex, nofollow" />', '<meta name="robots" content="index, follow" />')
  html = html.replace('<meta property="og:locale"', `<meta property="og:url" content="${ORIGIN}" />\n    <meta property="og:locale"`)
  fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}sitemap.xml\n`)
  const today = new Date().toISOString().slice(0, 10)
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${ORIGIN}</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`)
  fs.copyFileSync(path.join(root, 'launch/_redirects'), path.join(dist, '_redirects'))
  fs.copyFileSync(path.join(root, 'launch/_headers'), path.join(dist, '_headers'))
  try { fs.unlinkSync(path.join(dist, '.nojekyll')) } catch {}
  fs.writeFileSync(path.join(dist, '404.html'), html) // real 404 status for unknown paths (no SPA soft-404)
  if (/noindex|github\.io|ingrid-transport-preview|greenwin/i.test(html)) throw new Error('launch build still has preview strings')
} else if (!/noindex/.test(html)) throw new Error('preview must be noindex')
fs.writeFileSync(path.join(dist, 'index.html'), html)
console.log('prerendered', html.length)
