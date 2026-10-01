/* ─── Application des métadonnées lors d'une navigation client ────────────────
   Le HTML statique produit par scripts/prerender.mjs porte déjà le bon <head>
   au premier chargement. Ce hook couvre l'autre cas : l'utilisateur arrive sur
   une page puis navigue en interne, sans rechargement. React Router ne touche
   pas au <head>, donc on l'ajuste à la main.

   Les valeurs viennent de data/routeMeta.js, la même source que le prérendu :
   impossible que les deux divergent.
─────────────────────────────────────────────────────────────────────────── */
import { useEffect } from 'react'
import { getRouteMeta } from '../data/routeMeta'

const JSONLD_ID = 'route-json-ld'

function setMeta(selector, attr, value) {
  const el = document.querySelector(selector)
  if (el && value != null) el.setAttribute(attr, value)
}

export function usePageMeta(path) {
  useEffect(() => {
    const meta = getRouteMeta(path)

    /* On mémorise l'état courant pour le restaurer au démontage : sans ça, en
       quittant une page SEO pour le générateur, on garderait son titre. */
    const prev = {
      title:     document.title,
      desc:      document.querySelector('meta[name="description"]')?.getAttribute('content'),
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
      ogTitle:   document.querySelector('meta[property="og:title"]')?.getAttribute('content'),
      ogDesc:    document.querySelector('meta[property="og:description"]')?.getAttribute('content'),
      ogUrl:     document.querySelector('meta[property="og:url"]')?.getAttribute('content'),
      ogImage:   document.querySelector('meta[property="og:image"]')?.getAttribute('content'),
    }

    document.title = meta.title
    setMeta('meta[name="description"]',        'content', meta.description)
    setMeta('link[rel="canonical"]',           'href',    meta.canonical)
    setMeta('meta[property="og:title"]',       'content', meta.ogTitle)
    setMeta('meta[property="og:description"]', 'content', meta.ogDescription)
    setMeta('meta[property="og:url"]',         'content', meta.canonical)
    setMeta('meta[property="og:image"]',       'content', meta.ogImage)

    /* jsonLd null = la route garde les blocs d'index.html (cas de l'accueil). */
    let script = null
    if (meta.jsonLd) {
      script = document.getElementById(JSONLD_ID)
      if (!script) {
        script = document.createElement('script')
        script.id = JSONLD_ID
        script.type = 'application/ld+json'
        document.head.appendChild(script)
      }
      script.textContent = JSON.stringify(meta.jsonLd)
    }

    return () => {
      document.title = prev.title
      setMeta('meta[name="description"]',        'content', prev.desc)
      setMeta('link[rel="canonical"]',           'href',    prev.canonical)
      setMeta('meta[property="og:title"]',       'content', prev.ogTitle)
      setMeta('meta[property="og:description"]', 'content', prev.ogDesc)
      setMeta('meta[property="og:url"]',         'content', prev.ogUrl)
      setMeta('meta[property="og:image"]',       'content', prev.ogImage)
      document.getElementById(JSONLD_ID)?.remove()
    }
  }, [path])
}
