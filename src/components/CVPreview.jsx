/* ─── CVPreview ───────────────────────────────────────────────────────────────
   Vue plein écran : aperçu du CV + bouton export PDF.
   Utilise le templateMap partagé pour le rendu et l'export.
─────────────────────────────────────────────────────────────────────────── */
import { useState } from 'react'
import { templateMap } from '../templates/templateMap'

export default function CVPreview({ cvData, template, onBack }) {
  const [isExporting, setIsExporting] = useState(false)

  const TemplateComponent = templateMap[template] || templateMap.moderne

  const handleDownload = async () => {
    if (!window.html2pdf) {
      alert('Le module de génération PDF n\'est pas encore chargé. Veuillez patienter et réessayer.')
      return
    }

    setIsExporting(true)

    const source    = document.getElementById('cv-to-print')
    const firstName = cvData.personal.firstName || 'Mon'
    const lastName  = cvData.personal.lastName  || 'CV'

    // ── Hauteur de page dynamique ─────────────────────────────────────────────
    // Une seule page jsPDF à la hauteur exacte du contenu → aucune coupure.
    // ─────────────────────────────────────────────────────────────────────────
    const contentHeightPx = source.scrollHeight
    const contentHeightMm = Math.ceil(contentHeightPx * (210 / 794))

    // ── Capture directe de l'élément (pas de clone) ───────────────────────────
    // html2canvas résout lui-même la position du nœud via
    // getBoundingClientRect() + window.pageYOffset → alignement parfait
    // sans manipulation du DOM ni du scroll.
    // ─────────────────────────────────────────────────────────────────────────
    const opt = {
      margin: 0,
      filename: `CV-${firstName}-${lastName}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        logging: false,
      },
      jsPDF: {
        unit: 'mm',
        format: [210, contentHeightMm], // page sur-mesure : largeur A4, hauteur réelle
        orientation: 'portrait',
      },
    }

    try {
      await window.html2pdf().set(opt).from(source).save()
    } catch (err) {
      console.error('Erreur lors de la génération du PDF :', err)
      alert('Une erreur est survenue lors de la génération du PDF.')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-200 flex flex-col">
      {/* Top action bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Modifier le formulaire
          </button>

          <div className="text-sm font-medium text-gray-500 hidden sm:block">
            Prévisualisation du CV
          </div>

          <button
            onClick={handleDownload}
            disabled={isExporting}
            className={`flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-xl shadow-md transition-all duration-200 active:scale-95 ${
              isExporting
                ? 'bg-gray-400 cursor-not-allowed text-white'
                : 'bg-blue-700 hover:bg-blue-800 text-white shadow-blue-200 hover:shadow-blue-300'
            }`}
          >
            {isExporting ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Génération en cours…
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Télécharger en PDF
              </>
            )}
          </button>
        </div>
      </div>

      {/* CV preview area */}
      <div className="flex-1 flex justify-center items-start py-8 px-4">
        <div className="shadow-2xl shadow-black/20">
          {/* This div is captured by html2pdf */}
          <div id="cv-to-print" style={{ width: '794px', background: '#fff' }}>
            <TemplateComponent cvData={cvData} />
          </div>
        </div>
      </div>
    </div>
  )
}
