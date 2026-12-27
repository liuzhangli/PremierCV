/* ─── Serveur local reproduisant l'ordre de routage de Vercel ─────────────────
   `vite preview` ne convient pas pour cette vérification : son repli SPA
   intercepte /cv-bts avant de résoudre le dossier, et sert index.html. On
   croirait le prérendu cassé alors qu'il ne l'est pas.

   Vercel applique, dans cet ordre :
     1. redirects (vercel.json)
     2. fichiers statiques — un dossier contenant index.html est servi
        aussi bien sur /x que sur /x/
     3. rewrites (vercel.json), d'où le repli SPA

   C'est ce que ce serveur rejoue, à partir du vrai vercel.json et du vrai
   dist/. Il ne remplace pas un déploiement de préproduction, mais il permet
   de vérifier la mécanique avant de pousser quoi que ce soit.

   Usage :  npm run serve:vercel      (puis Ctrl+C)
─────────────────────────────────────────────────────────────────────────── */
import { createServer } from 'node:http'
import { readFileSync, existsSync, statSync } from 'node:fs'
import { join, extname, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root    = join(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(root, 'dist')
const config  = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'))
const PORT    = Number(process.env.PORT) || 4180

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'text/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.svg':  'image/svg+xml',
  '.png':  'image/png',
  '.webp': 'image/webp',
  '.xml':  'application/xml; charset=utf-8',
  '.txt':  'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
}

/* Vercel accepte des motifs dans `source`; ici ce sont des chemins exacts
   et le motif fourre-tout du rewrite. On couvre les deux. */
function matches(source, pathname) {
  if (source === pathname) return true
  try {
    return new RegExp('^' + source.replace(/\/\(\.\*\)$/, '/.*') + '$').test(pathname)
  } catch {
    return false
  }
}

function resolveFile(pathname) {
  const rel = pathname.replace(/^\/+/, '')
  const direct = join(distDir, rel)

  if (rel && existsSync(direct) && statSync(direct).isFile()) return direct

  const asDir = join(distDir, rel, 'index.html')
  if (existsSync(asDir)) return asDir

  return null
}

const server = createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname)

  // 1 — redirects
  for (const r of config.redirects ?? []) {
    if (matches(r.source, pathname)) {
      const code = r.statusCode ?? (r.permanent ? 308 : 307)
      res.writeHead(code, { Location: r.destination })
      return res.end()
    }
  }

  // 2 — fichiers statiques
  let file = resolveFile(pathname)

  // 3 — rewrites (repli SPA)
  if (!file) {
    for (const r of config.rewrites ?? []) {
      if (matches(r.source, pathname)) {
        file = resolveFile(r.destination)
        break
      }
    }
  }

  if (!file) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
    return res.end('404')
  }

  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' })
  res.end(readFileSync(file))
})

server.listen(PORT, () => {
  console.log(`Serveur « façon Vercel » sur http://localhost:${PORT} (dist/)`)
})
