/* ─── Prérendu statique ───────────────────────────────────────────────────────
   Pour chaque route déclarée dans src/data/routeMeta.js :
     1. rend l'application avec renderToString dans un StaticRouter
     2. injecte le HTML dans le <div id="root"> du gabarit dist/index.html
     3. remplace les balises <head> par celles de la source unique
     4. écrit dist/<route>/index.html

   Aucun navigateur n'est lancé : l'application ne fait aucun appel réseau au
   premier rendu, un seul passage de rendu suffit donc à produire le HTML final.

   Les routes du générateur (/creer-mon-cv…) ne sont pas dans la liste et ne
   doivent pas y entrer : leur aperçu contient neuf CV de démonstration aux
   noms fictifs, qu'on ne veut pas voir servis comme contenu indexable.
─────────────────────────────────────────────────────────────────────────── */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root    = join(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(root, 'dist')

const { render, ROUTE_META, SITE_URL } = await import(
  new URL('../dist-ssr/entry-server.js', import.meta.url).href
)

const templatePath = join(distDir, 'index.html')
if (!existsSync(templatePath)) {
  console.error('dist/index.html introuvable — lancer « vite build » avant le prérendu.')
  process.exit(1)
}
const template = readFileSync(templatePath, 'utf8')

/* ── Remplacement d'une balise du <head> ──────────────────────────────────
   On réécrit l'attribut d'une balise déjà présente dans le gabarit plutôt
   que d'en ajouter une : pas de doublon possible, et une balise absente du
   gabarit reste absente (choix explicite, pas un oubli silencieux).
─────────────────────────────────────────────────────────────────────────── */
function replaceAttr(html, tagMatcher, attr, value) {
  if (value == null) return html

  const tagRe = new RegExp('<' + tagMatcher + '[^>]*>', 'i')
  const found = html.match(tagRe)
  if (!found) {
    console.warn('  balise introuvable dans le gabarit : ' + tagMatcher)
    return html
  }

  const attrRe = new RegExp('(' + attr + '=")([^"]*)(")', 'i')
  if (!attrRe.test(found[0])) {
    console.warn('  attribut ' + attr + ' absent de ' + tagMatcher)
    return html
  }

  const updated = found[0].replace(attrRe, (_, before, __, after) => before + escapeAttr(value) + after)
  return html.replace(found[0], updated)
}

const escapeAttr = v => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;')

/* Le contenu d'un <script> JSON-LD ne doit jamais pouvoir fermer sa balise. */
const safeJsonLd = data => JSON.stringify(data).replace(/</g, '\u003c')

function applyMeta(html, meta) {
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`)
  html = replaceAttr(html, 'meta[^>]*name="description"',           'content', meta.description)
  html = replaceAttr(html, 'link[^>]*rel="canonical"',              'href',    meta.canonical)
  html = replaceAttr(html, 'meta[^>]*property="og:title"',          'content', meta.ogTitle)
  html = replaceAttr(html, 'meta[^>]*property="og:description"',    'content', meta.ogDescription)
  html = replaceAttr(html, 'meta[^>]*property="og:url"',            'content', meta.canonical)
  html = replaceAttr(html, 'meta[^>]*property="og:image"',          'content', meta.ogImage)
  /* Les cartes Twitter reprenaient le titre de l'accueil sur toutes les pages :
     visible dès qu'un lien est partagé. On les aligne sur l'Open Graph. */
  html = replaceAttr(html, 'meta[^>]*name="twitter:title"',         'content', meta.ogTitle)
  html = replaceAttr(html, 'meta[^>]*name="twitter:description"',   'content', meta.ogDescription)
  html = replaceAttr(html, 'meta[^>]*name="twitter:image"',         'content', meta.ogImage)

  /* jsonLd null : la route conserve les blocs du gabarit (cas de l'accueil).
     Sinon on retire ceux du gabarit — sans quoi une page SEO servirait la
     FAQPage de l'accueil en plus de la sienne — et on écrit les siens. */
  if (meta.jsonLd) {
    html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '')
    if (meta.jsonLd.length > 0) {
      const block = `\n    <script type="application/ld+json" id="route-json-ld">${safeJsonLd(meta.jsonLd)}</script>`
      html = html.replace('</head>', `${block}\n  </head>`)
    }
  }

  /* Le <noscript> d'index.html est une copie de la page d'accueil, écrite à
     l'époque où le <div id="root"> partait vide. Sur une page prérendue il
     fait doublon : un second <h1> et 300 mots d'accueil sur chaque URL. Le
     vrai contenu étant désormais dans le HTML, on ne le garde que sur « / »,
     où il reste cohérent. */
  if (meta.path !== '/') {
    html = html.replace(/\s*<noscript>[\s\S]*?<\/noscript>/gi, '')
  }

  return html
}

const escapeHtml = v =>
  String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/* ── Génération ───────────────────────────────────────────────────────────── */
const ROOT_DIV = /<div id="root">\s*<\/div>/

if (!ROOT_DIV.test(template)) {
  console.error('Le <div id="root"></div> est introuvable dans dist/index.html.')
  process.exit(1)
}

let written = 0
const failures = []

for (const meta of ROUTE_META) {
  try {
    const appHtml = render(meta.path)
    let html = template.replace(ROOT_DIV, `<div id="root">${appHtml}</div>`)
    html = applyMeta(html, meta)

    const outPath = meta.path === '/'
      ? join(distDir, 'index.html')
      : join(distDir, meta.path.replace(/^\//, ''), 'index.html')

    mkdirSync(dirname(outPath), { recursive: true })
    writeFileSync(outPath, html, 'utf8')
    written++
    console.log(`  ✓ ${meta.path.padEnd(24)} ${(appHtml.length / 1024).toFixed(0)} Ko de HTML`)
  } catch (err) {
    failures.push({ path: meta.path, err })
    console.error(`  ✗ ${meta.path} — ${err.message}`)
  }
}

console.log(`\nPrérendu : ${written}/${ROUTE_META.length} routes écrites.`)

/* ── sitemap.xml ──────────────────────────────────────────────────────────
   Généré depuis la même liste que le prérendu : une route prérendue est au
   sitemap, et rien d'autre ne peut s'y glisser. Fini la liste tenue à la
   main dans public/, qui avait déjà dix URLs de retard.

   lastmod porte la date du build : c'est la date de dernière publication de
   la page, la seule information fiable dont on dispose ici.
─────────────────────────────────────────────────────────────────────────── */
const lastmod = new Date().toISOString().slice(0, 10)

const urls = ROUTE_META.map(meta => [
  '  <url>',
  `    <loc>${meta.canonical}</loc>`,
  `    <lastmod>${lastmod}</lastmod>`,
  `    <changefreq>${meta.changefreq ?? 'monthly'}</changefreq>`,
  `    <priority>${meta.priority ?? '0.8'}</priority>`,
  '  </url>',
].join('\n')).join('\n\n')

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  '',
  urls,
  '',
  '</urlset>',
  '',
].join('\n')

writeFileSync(join(distDir, 'sitemap.xml'), sitemap, 'utf8')
console.log(`Sitemap : ${ROUTE_META.length} URLs.`)

/* robots.txt est écrit ici aussi, pour que la directive Sitemap ne puisse
   pas pointer vers un fichier que le build ne produirait plus. */
writeFileSync(
  join(distDir, 'robots.txt'),
  ['User-agent: *', 'Allow: /', '', `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join('\n'),
  'utf8'
)
console.log('robots.txt écrit.')

/* Un échec doit casser le build : mieux vaut un déploiement rouge qu'une page
   silencieusement vide en production. */
if (failures.length > 0) {
  console.error(`${failures.length} route(s) en échec.`)
  process.exit(1)
}
