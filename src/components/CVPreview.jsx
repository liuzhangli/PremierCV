/* ─── CVPreview ───────────────────────────────────────────────────────────────
   Vue plein écran : aperçu du CV + export PDF.
   Design beige/orange. Célébration animée après téléchargement.
─────────────────────────────────────────────────────────────────────────── */
import { useState, useEffect } from 'react'
import { templateMap } from '../templates/templateMap'

export default function CVPreview({ cvData, template, onBack }) {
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
      <div className="flex-1 flex justify-center items-start py-8 px-4">
        <div style={{ boxShadow: '0 8px 40px rgba(58, 51, 43, 0.18)', borderRadius: '4px' }}>
          <div id="cv-to-print" style={{ width: '794px', background: '#fff' }}>
            <TemplateComponent cvData={cvData} />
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
   Apparaît après le téléchargement. Checkmark rebondissant + confettis.
   Se referme automatiquement ou au clic.
─────────────────────────────────────────────────────────────────────────── */
function DownloadCelebration({ firstName, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000)
    return () => clearTimeout(t)
  }, [onDone])

  const confettiPieces = [
    { color: '#F47B36', cx: '-55px', cy: '-90px',  delay: '0ms',   size: '10px', r: '2px'   },
    { color: '#E8B44A', cx:  '45px', cy: '-80px',  delay: '60ms',  size: '8px',  r: '50%'   },
    { color: '#5C4A38', cx: '-30px', cy: '-100px', delay: '30ms',  size: '11px', r: '3px'   },
    { color: '#F47B36', cx:  '60px', cy: '-95px',  delay: '90ms',  size: '9px',  r: '50%'   },
    { color: '#E8B44A', cx: '-20px', cy: '-75px',  delay: '15ms',  size: '13px', r: '2px'   },
    { color: '#FCE7D5', cx:  '35px', cy: '-105px', delay: '45ms',  size: '8px',  r: '50%'   },
    { color: '#F47B36', cx:  '-5px', cy: '-85px',  delay: '75ms',  size: '10px', r: '3px'   },
    { color: '#5C4A38', cx:  '70px', cy: '-70px',  delay: '20ms',  size: '7px',  r: '50%'   },
  ]

  return (
    /* Fond semi-transparent */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(58, 51, 43, 0.25)', backdropFilter: 'blur(4px)' }}
      onClick={onDone}
    >
      {/* Carte centrale — on arrête la propagation pour ne pas fermer au clic dans la carte */}
      <div
        className="relative bg-parchment border border-warmtan rounded-3xl shadow-card px-10 py-8 flex flex-col items-center gap-4 max-w-xs w-full animate-slide-up overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Confettis — absolus, partent du centre */}
        {confettiPieces.map((p, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: p.size,
              height: p.size,
              background: p.color,
              borderRadius: p.r,
              animation: `confettiPiece 0.9s ease-out ${p.delay} forwards`,
              '--cx': p.cx,
              '--cy': p.cy,
              pointerEvents: 'none',
            }}
          />
        ))}

        {/* Checkmark animé */}
        <div className="w-20 h-20 bg-rust rounded-full flex items-center justify-center shadow-btn-rust animate-bounce-check flex-shrink-0">
          <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Message */}
        <div className="text-center z-10">
          <p className="font-extrabold text-walnut text-xl tracking-tight">CV téléchargé !</p>
          <p className="text-driftwood text-sm font-semibold mt-1.5">
            {firstName
              ? `Bonne chance, ${firstName} 🎉`
              : 'Bonne chance pour tes candidatures ! 🎉'}
          </p>
        </div>

        {/* Fermer */}
        <button
          onClick={onDone}
          className="text-xs font-bold text-driftwood hover:text-rust transition-colors duration-150 z-10"
        >
          Fermer
        </button>
      </div>
    </div>
  )
}
