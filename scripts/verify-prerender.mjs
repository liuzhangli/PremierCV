/* ─── Vérification du prérendu ────────────────────────────────────────────────
   Contrôle le HTML brut de dist/, sans exécuter la moindre ligne de
   JavaScript : c'est exactement ce que voit un robot qui ne rend pas la page.

   Usage :  npm run verify:seo
─────────────────────────────────────────────────────────────────────────── */
import { readFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root    = join(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(root, 'dist')

const { ROUTE_META } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url).href)

/* Noms fictifs des CV de démonstration du sélecteur de modèles : ils ne
   doivent apparaître dans aucun fichier statique. */
const NOMS_FICTIFS = [
  'Lucas Bernard', 'Sophie Martin', 'Hugo Leroux', 'Emma Petit', 'Tom Girard',
  'Chloé Moreau', 'Nathan Favre', 'Julie Blanc', 'Axel Dubois',
]

const strip = s => s.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()

let erreurs = 0
const fail = msg => { console.log('  ECHEC  ' + msg); erreurs++ }

console.log('\n── Une page par route, avec son propre <h1> et son propre <title> ──\n')

const titresVus = new Map()
const h1Vus     = new Map()

for (const meta of ROUTE_META) {
  const rel  = meta.path === '/' ? 'index.html' : join(meta.path.slice(1), 'index.html')
  const file = join(distDir, rel)

  if (!existsSync(file)) { fail(`${meta.path} — fichier absent : ${rel}`); continue }

  const html = readFileSync(file, 'utf8')

  const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]
  const h1s   = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => strip(m[1]))
  const canon = (html.match(/rel="canonical"[^>]*href="([^"]*)"/i) || [])[1]
  const rootRempli = !/<div id="root">\s*<\/div>/.test(html)

  if (!title)                      fail(`${meta.path} — pas de <title>`)
  else if (strip(title) !== meta.title) fail(`${meta.path} — <title> inattendu : ${title}`)

  if (h1s.length === 0)            fail(`${meta.path} — aucun <h1> dans le HTML brut`)
  if (!rootRempli)                 fail(`${meta.path} — <div id="root"> vide, le prérendu n'a rien écrit`)
  if (canon !== meta.canonical)    fail(`${meta.path} — canonical = ${canon}`)

  for (const n of NOMS_FICTIFS) {
    if (html.includes(n)) fail(`${meta.path} — contient le nom fictif « ${n} »`)
  }

  if (title) {
    if (titresVus.has(title)) fail(`${meta.path} — <title> identique à ${titresVus.get(title)}`)
    else titresVus.set(title, meta.path)
  }
  const h1Principal = h1s[h1s.length - 1]
  if (h1Principal) {
    if (h1Vus.has(h1Principal)) fail(`${meta.path} — <h1> identique à ${h1Vus.get(h1Principal)}`)
    else h1Vus.set(h1Principal, meta.path)
  }

  const octets = Buffer.byteLength(html)
  console.log(
    `  ${meta.path.padEnd(22)} ${String(h1s.length).padStart(2)} h1  ${String(Math.round(octets / 1024)).padStart(3)} Ko  ${(h1Principal || '').slice(0, 52)}`
  )
}

console.log('\n── Le générateur ne doit pas être prérendu ──\n')

for (const p of ['creer-mon-cv', 'creer-mon-cv/editeur', 'creer-mon-cv/apercu']) {
  const f = join(distDir, p, 'index.html')
  if (existsSync(f)) fail(`/${p} a été prérendu alors qu'il ne doit pas l'être`)
  else console.log(`  OK     /${p} non prérendu, sert index.html tel quel`)
}

const accueil = readFileSync(join(distDir, 'index.html'), 'utf8')
const fuites  = NOMS_FICTIFS.filter(n => accueil.includes(n))
if (fuites.length) fail(`dist/index.html contient ${fuites.join(', ')}`)
else console.log(`  OK     aucun des ${NOMS_FICTIFS.length} noms fictifs dans le HTML statique`)

console.log(
  erreurs === 0
    ? `\nTout est bon : ${ROUTE_META.length} routes vérifiées.\n`
    : `\n${erreurs} problème(s) détecté(s).\n`
)
process.exit(erreurs === 0 ? 0 : 1)
