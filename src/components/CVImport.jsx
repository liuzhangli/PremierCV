/* ─── CVImport ────────────────────────────────────────────────────────────────
   Import d'un ancien CV (PDF / DOCX / TXT) pour pré-remplir le formulaire.

   Tout se passe dans le navigateur : aucun fichier n'est envoyé sur un serveur.
   Les bibliothèques de lecture (pdf.js, mammoth) sont chargées depuis un CDN
   uniquement au premier import, pour ne pas alourdir le chargement du site.

   Le flux est volontairement en 3 temps :
     1. l'utilisateur dépose son fichier
     2. on lui montre ce qui a été détecté
     3. il confirme avant que le formulaire soit modifié
─────────────────────────────────────────────────────────────────────────── */
import { useRef, useState } from 'react'
import { parseCvText } from '../utils/cvParser'

const PDFJS_SRC    = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'
const PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'
const MAMMOTH_SRC  = 'https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js'

const MAX_SIZE = 10 * 1024 * 1024 // 10 Mo

/* Charge un script CDN une seule fois et résout quand il est prêt. */
const scriptCache = {}
function loadScript(src) {
  if (scriptCache[src]) return scriptCache[src]
  scriptCache[src] = new Promise((resolve, reject) => {
    const el = document.createElement('script')
    el.src = src
    el.async = true
    el.onload = () => resolve()
    el.onerror = () => {
      delete scriptCache[src]
      reject(new Error('Chargement impossible : ' + src))
    }
    document.head.appendChild(el)
  })
  return scriptCache[src]
}

/* ── Extraction du texte selon le type de fichier ──────────────────────────── */

async function extractFromPdf(file) {
  await loadScript(PDFJS_SRC)
  const pdfjs = window.pdfjsLib
  if (!pdfjs) throw new Error('Lecteur PDF indisponible')
  pdfjs.GlobalWorkerOptions.workerSrc = PDFJS_WORKER

  const buffer = await file.arrayBuffer()
  const pdf = await pdfjs.getDocument({ data: buffer }).promise

  const pages = []
  const maxPages = Math.min(pdf.numPages, 6)
  for (let p = 1; p <= maxPages; p++) {
    const page    = await pdf.getPage(p)
    const content = await page.getTextContent()

    /* pdf.js renvoie des fragments sans retour à la ligne : on reconstitue
       les lignes en comparant la position verticale de chaque fragment. */
    let lastY = null
    let line  = ''
    const lines = []
    for (const item of content.items) {
      const y = item.transform?.[5]
      if (lastY !== null && Math.abs(y - lastY) > 3) {
        lines.push(line.trim())
        line = ''
      }
      line += item.str + (item.hasEOL ? '\n' : ' ')
      lastY = y
    }
    if (line.trim()) lines.push(line.trim())
    pages.push(lines.join('\n'))
  }
  return pages.join('\n')
}

async function extractFromDocx(file) {
  await loadScript(MAMMOTH_SRC)
  const mammoth = window.mammoth
  if (!mammoth) throw new Error('Lecteur Word indisponible')
  const buffer = await file.arrayBuffer()
  const { value } = await mammoth.extractRawText({ arrayBuffer: buffer })
  return value || ''
}

async function extractText(file) {
  const name = file.name.toLowerCase()
  if (name.endsWith('.pdf'))  return extractFromPdf(file)
  if (name.endsWith('.docx')) return extractFromDocx(file)
  if (name.endsWith('.txt') || name.endsWith('.md')) return file.text()
  if (name.endsWith('.doc')) {
    throw new Error("Les anciens fichiers .doc ne sont pas lisibles. Enregistre ton CV en PDF ou .docx, puis réessaie.")
  }
  throw new Error('Format non reconnu. Formats acceptés : PDF, DOCX, TXT.')
}

/* ── Composant ─────────────────────────────────────────────────────────────── */

export default function CVImport({ cvData, onApply }) {
  const [open,     setOpen]     = useState(false)
  const [status,   setStatus]   = useState('idle') // idle | loading | done | error
  const [error,    setError]    = useState('')
  const [result,   setResult]   = useState(null)   // { fileName, found, data }
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef(null)

  const reset = () => { setStatus('idle'); setError(''); setResult(null) }

  const handleFile = async file => {
    if (!file) return
    reset()

    if (file.size > MAX_SIZE) {
      setStatus('error')
      setError('Fichier trop lourd (10 Mo maximum).')
      return
    }

    setStatus('loading')
    try {
      const text = await extractText(file)

      if (!text || text.replace(/\s/g, '').length < 60) {
        setStatus('error')
        setError(
          "Aucun texte n'a pu être lu. Si ton CV est un scan ou une image, " +
          "le texte n'est pas récupérable — il faudra remplir les champs à la main."
        )
        return
      }

      const parsed = parseCvText(text)
      if (!parsed.found.length) {
        setStatus('error')
        setError(
          "Le texte a bien été lu, mais aucune information n'a pu être reconnue " +
          'automatiquement. La mise en page de ce CV est probablement trop atypique.'
        )
        return
      }

      setResult({ fileName: file.name, found: parsed.found, data: parsed.data })
      setStatus('done')
    } catch (e) {
      setStatus('error')
      setError(e.message || "Impossible de lire ce fichier.")
    }
  }

  const onDrop = e => {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files?.[0])
  }

  const apply = () => {
    onApply(result.data)
    setOpen(false)
    reset()
  }

  return (
    <section className="bg-parchment rounded-2xl border border-warmtan shadow-soft overflow-hidden">

      {/* ── En-tête cliquable ─────────────────────────────── */}
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        className="w-full px-5 py-4 flex items-center gap-3.5 text-left hover:bg-warmbeige/50 transition-colors duration-150"
      >
        <div className="w-9 h-9 rounded-xl bg-warmbeige flex items-center justify-center flex-shrink-0 text-lg border border-warmtan">
          📄
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-extrabold text-walnut text-[15px] leading-tight tracking-tight">
            J'ai déjà un CV
          </h3>
          <p className="text-xs text-driftwood font-medium mt-0.5 leading-snug">
            Importe-le pour remplir le formulaire automatiquement
          </p>
        </div>
        <svg
          className={`w-5 h-5 text-driftwood flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* ── Contenu déplié ────────────────────────────────── */}
      {open && (
        <div className="px-5 pb-5 sm:px-6 sm:pb-6 border-t border-warmtan pt-5">

          {/* Étape 1 — dépôt du fichier */}
          {status !== 'done' && (
            <>
              <div
                onDragOver={e => { e.preventDefault(); setDragging(true) }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                onClick={() => status !== 'loading' && inputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click() }}
                className={`
                  rounded-2xl border-2 border-dashed px-4 py-8 text-center cursor-pointer
                  transition-colors duration-150
                  ${dragging ? 'border-rust bg-warmbeige' : 'border-warmtan bg-cream hover:border-rust/60 hover:bg-warmbeige/50'}
                  ${status === 'loading' ? 'pointer-events-none opacity-70' : ''}
                `}
              >
                {status === 'loading' ? (
                  <>
                    <div className="w-8 h-8 mx-auto mb-3 rounded-full border-[3px] border-warmtan border-t-rust animate-spin" />
                    <p className="text-sm font-bold text-walnut">Lecture du CV en cours…</p>
                    <p className="text-xs text-driftwood mt-1">Cela prend quelques secondes</p>
                  </>
                ) : (
                  <>
                    <div className="text-3xl mb-2">📥</div>
                    <p className="text-sm font-bold text-walnut">
                      Dépose ton ancien CV ici
                    </p>
                    <p className="text-xs text-driftwood mt-1">
                      ou clique pour choisir un fichier · PDF, DOCX ou TXT
                    </p>
                  </>
                )}
              </div>

              <input
                ref={inputRef}
                type="file"
                accept=".pdf,.docx,.txt,.md,application/pdf,text/plain"
                className="hidden"
                onChange={e => { handleFile(e.target.files?.[0]); e.target.value = '' }}
              />

              {status === 'error' && (
                <div className="mt-4 rounded-xl border border-rust/40 bg-rust/5 px-4 py-3">
                  <p className="text-sm font-bold text-rust">Import impossible</p>
                  <p className="text-xs text-walnut/80 mt-1 leading-relaxed">{error}</p>
                </div>
              )}

              <p className="text-[11px] text-driftwood mt-4 leading-relaxed">
                🔒 Ton fichier est lu directement dans ton navigateur : il n'est
                jamais envoyé sur Internet. La détection est automatique mais pas
                parfaite — pense à relire et corriger les champs ensuite.
              </p>
            </>
          )}

          {/* Étape 2 — récapitulatif avant application */}
          {status === 'done' && result && (
            <>
              <div className="rounded-2xl border border-warmtan bg-cream px-4 py-4">
                <p className="text-sm font-extrabold text-walnut">
                  ✅ Informations détectées
                </p>
                <p className="text-xs text-driftwood mt-0.5 truncate">{result.fileName}</p>

                <ul className="mt-3 space-y-1.5">
                  {result.found.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-[13px] text-walnut">
                      <span className="text-rust font-bold flex-shrink-0 leading-5">•</span>
                      <span className="leading-5">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-xl border border-warmtan bg-warmbeige/60 px-4 py-3">
                <p className="text-xs text-walnut leading-relaxed">
                  <strong className="font-bold">Attention :</strong> appliquer l'import
                  remplacera le contenu actuel des sections détectées.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 mt-4">
                <button
                  type="button"
                  onClick={apply}
                  className="btn-primary flex-1 justify-center text-sm px-5 py-3 rounded-xl"
                >
                  Remplir mon CV avec ces infos
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="flex-1 sm:flex-initial px-5 py-3 rounded-xl border border-warmtan bg-parchment text-sm font-bold text-walnut hover:bg-warmbeige transition-colors duration-150"
                >
                  Annuler
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  )
}
