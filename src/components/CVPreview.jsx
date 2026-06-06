/* ─── CVPreview ───────────────────────────────────────────────────────────────
   Vue plein écran : aperçu du CV + export PDF.
   Design beige/orange. Célébration avec confettis plein écran après téléchargement.
─────────────────────────────────────────────────────────────────────────── */
import { useState, useEffect } from 'react'
import { templateMap } from '../templates/templateMap'

/* ── Palette et générateur de confettis ─────────────────────────────────── */
const CONFETTI_COLORS = [
  '#F47B36', '#D9621C', '#FCE7D5',   // orange rust (couleur principale)
  '#E8B44A', '#F5C842',               // caramel / or
  '#3A332B', '#8B5E3C',               // marrons chauds
  '#E6DBC9', '#FAF5EC',               // beiges clairs
  '#5C4A38',                          // espresso
]

function rnd(min, max) { return min + Math.random() * (max - min) }
function pick(arr)      { return arr[Math.floor(Math.random() * arr.length)] }

function generateConfetti(count = 90) {
  return Array.from({ length: count }, (_, i) => {
    const isRect = Math.random() > 0.45
    return {
      id:     i,
      left:   rnd(0, 100),           // % largeur écran
      delay:  rnd(0, 1.4),           // secondes avant de tomber
      dur:    rnd(2.2, 4.0),         // durée de la chute
      width:  isRect ? rnd(4, 8)   : rnd(7, 13),
      height: isRect ? rnd(12, 20) : rnd(7, 13),
      color:  pick(CONFETTI_COLORS),
      radius: isRect ? '2px' : '50%',
      drift:  rnd(-90, 90),          // px de dérive latérale
      spin:   rnd(360, 1080),        // degrés de rotation totale
    }
  })
}

export default function CVPreview({ cvData, template, onBack, accentColor, fontScale }) {
  const [isExporting,    setIsExporting]    = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)

  const TemplateComponent = templateMap[template] || templateMap.moderne

  const handleDownload = async () => {
    if (!window.html2pdf) {
      alert("Le module de génération PDF n'est pas encore chargé. Veuillez patienter et réessayer.")
      return
    }
    setIsExporting(true)

    const source    = document.getElementById('cv-to-print')
    const firstName = cvData.personal.firstName || 'Mon'
    const lastName  = cvData.personal.lastName  || 'CV'

    const contentHeightPx = source.scrollHeight
    const contentHeightMm = Math.ceil(contentHeightPx * (210 / 794))

    const opt = {
      margin: 0,
      filename: `CV-${firstName}-${lastName}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: 'mm', format: [210, contentHeightMm], orientation: 'portrait' },
    }

    try {
      await window.html2pdf().set(opt).from(source).save()
      setShowCelebration(true)
    } catch (err) {
      console.error('Erreur lors de la génération du PDF :', err)
      alert('Une erreur est survenue lors de la génération du PDF.')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="min-h-screen bg-warmbeige flex flex-col">

      {/* ── Barre d'actions sticky ──────────────────────────────── */}
      <div className="sticky top-0 z-50 bg-parchment border-b border-warmtan shadow-soft">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">

          {/* Retour */}
          <button onClick={onBack} className="btn-secondary text-sm px-4 py-2 rounded-xl gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="hidden sm:inline">Modifier le formulaire</span>
            <span className="sm:hidden">Retour</span>
          </button>

          <p className="text-sm font-extrabold text-walnut hidden sm:block">
            Prévisualisation du CV
          </p>

          {/* Télécharger */}
          <button
            onClick={handleDownload}
            disabled={isExporting}
            className="btn-primary text-sm px-5 py-2.5 rounded-xl gap-2"
          >
            {isExporting ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Génération…
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Télécharger en PDF
              </>
            )}
          </button>
        </div>
      </div>

      {/* ── Aperçu du CV ────────────────────────────────────────── */}
      {/* flex-1 flex-col justify-center : centre verticalement le CV quand il est court,
          laisse défiler naturellement quand il dépasse la hauteur du viewport */}
      <div className="flex-1 flex flex-col justify-center items-center py-8 px-4">
        <div style={{ boxShadow: '0 8px 40px rgba(58, 51, 43, 0.18)', borderRadius: '4px' }}>
          <div id="cv-to-print" style={{ width: '794px', background: '#fff' }}>
            <TemplateComponent cvData={cvData} accentColor={accentColor} fontScale={fontScale} />
          </div>
        </div>
      </div>

      {/* ── Célébration ─────────────────────────────────────────── */}
      {showCelebration && (
        <DownloadCelebration
          firstName={cvData.personal.firstName}
          onDone={() => setShowCelebration(false)}
        />
      )}
    </div>
  )
}

/* ── Overlay de célébration ──────────────────────────────────────────────────
   Confettis plein écran + carte checkmark au centre.
   Se referme automatiquement (4.5 s) ou au clic sur le fond / "Fermer".
─────────────────────────────────────────────────────────────────────────── */
function DownloadCelebration({ firstName, onDone }) {
  /* Généré une seule fois à l'ouverture */
  const [pieces] = useState(() => generateConfetti(90))

  useEffect(() => {
    const t = setTimeout(onDone, 4500)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <>
      {/* ── Pluie de confettis plein écran (derrière la carte) ── */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 48, overflow: 'hidden' }}
        aria-hidden="true"
      >
        {pieces.map(p => (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left:         `${p.left}%`,
              top:          '-24px',
              width:        `${p.width}px`,
              height:       `${p.height}px`,
              background:   p.color,
              borderRadius: p.radius,
              animation:    `confettiFall ${p.dur}s ease-in ${p.delay}s both`,
              '--confetti-drift': `${p.drift}px`,
              '--confetti-spin':  `${p.spin}deg`,
            }}
          />
        ))}
      </div>

      {/* ── Fond semi-transparent cliquable ── */}
      <div
        className="fixed inset-0 flex items-center justify-center p-4"
        style={{ zIndex: 50, background: 'rgba(58, 51, 43, 0.22)', backdropFilter: 'blur(3px)' }}
        onClick={onDone}
      >
        {/* ── Carte centrale ── */}
        <div
          className="relative bg-parchment border border-warmtan rounded-3xl shadow-card px-10 py-9 flex flex-col items-center gap-4 max-w-xs w-full"
          style={{ animation: 'celebrationPop 0.45s cubic-bezier(0.34,1.56,0.64,1)' }}
          onClick={e => e.stopPropagation()}
        >
          {/* Cercle checkmark */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              background: '#F47B36',
              boxShadow: '0 6px 0 #D9621C, 0 10px 28px rgba(244,123,54,0.38)',
            }}
          >
            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          {/* Message */}
          <div className="text-center">
            <p className="font-extrabold text-walnut text-xl tracking-tight leading-tight">
              CV téléchargé ! 🎉
            </p>
            <p className="text-driftwood text-sm font-semibold mt-2 leading-snug">
              {firstName
                ? `Bonne chance, ${firstName} !`
                : 'Bonne chance pour tes candidatures !'}
            </p>
          </div>

          {/* Fermer */}
          <button
            onClick={onDone}
            className="text-xs font-bold text-driftwood hover:text-rust transition-colors duration-150"
          >
            Fermer
          </button>
        </div>
      </div>
    </>
  )
}
