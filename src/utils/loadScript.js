/* ─── Chargement de scripts CDN à la demande ──────────────────────────────────
   Les bibliothèques lourdes (html2pdf, pdf.js, mammoth) ne servent qu'à deux
   endroits précis du générateur. Les charger dans le <head> pénalisait toutes
   les pages du site, y compris les pages de contenu qui ne génèrent aucun PDF.

   Chaque script n'est injecté qu'une fois : la promesse est mise en cache et
   partagée par tous les appelants suivants.
─────────────────────────────────────────────────────────────────────────── */

const cache = {}

export function loadScript(src) {
  if (cache[src]) return cache[src]

  cache[src] = new Promise((resolve, reject) => {
    /* Le script peut déjà être présent (rendu serveur, autre appelant, cache
       navigateur) : inutile d'en injecter un second. */
    const existing = document.querySelector(`script[src="${src}"]`)
    if (existing && existing.dataset.loaded === 'true') return resolve()

    const el = existing || document.createElement('script')
    el.src = src
    el.async = true
    el.addEventListener('load', () => {
      el.dataset.loaded = 'true'
      resolve()
    })
    el.addEventListener('error', () => {
      /* On vide le cache pour qu'une nouvelle tentative soit possible : une
         coupure réseau passagère ne doit pas condamner la fonctionnalité. */
      delete cache[src]
      el.remove()
      reject(new Error('Chargement impossible : ' + src))
    })
    if (!existing) document.head.appendChild(el)
  })

  return cache[src]
}

/* ── html2pdf ──────────────────────────────────────────────────────────────
   Bundle d'environ 350 Ko (html2canvas + jsPDF inclus). Chargé au moment de
   l'export, pas au montage : la plupart des visiteurs ne téléchargent jamais
   de PDF, et ceux qui le font acceptent très bien une seconde d'attente
   pendant que le bouton affiche « Génération… ».
─────────────────────────────────────────────────────────────────────────── */
const HTML2PDF_SRC =
  'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js'

export async function loadHtml2Pdf() {
  if (typeof window.html2pdf === 'function') return window.html2pdf
  await loadScript(HTML2PDF_SRC)
  if (typeof window.html2pdf !== 'function') {
    throw new Error("html2pdf n'a pas été exposé par le script chargé")
  }
  return window.html2pdf
}
