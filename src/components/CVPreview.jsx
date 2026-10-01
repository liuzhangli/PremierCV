/* ─── CVPreview ───────────────────────────────────────────────────────────────
   Vue plein écran : aperçu du CV + export PDF.
   Design beige/orange. Célébration avec confettis plein écran après téléchargement.
─────────────────────────────────────────────────────────────────────────── */
import { useState, useEffect, useRef } from 'react'
import { templateMap } from '../templates/templateMap'
import { TEMPLATES } from './TemplateSelector'
import A4OverflowWarning from './A4OverflowWarning'
import { A4_WIDTH_PX, A4_HEIGHT_PX, A4_CAPTURE_HEIGHT_PX, useA4Overflow } from '../utils/a4'
import { loadHtml2Pdf } from '../utils/loadScript'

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

export default function CVPreview({ cvData, template, onTemplateChange, onBack, accentColor, fontScale, onFontScaleChange, bulletStyle, photoEnabled, sectionOrder = [] }) {
  const [isExporting,    setIsExporting]    = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)

  const TemplateComponent = templateMap[template] || templateMap.moderne

  /* Le CV doit tenir sur une page : on mesure en continu et on bloque
     l'export tant que ça déborde, plutôt que de livrer un PDF tronqué. */
  const printRef = useRef(null)
  const { isOverflowing, overflowPercent, heightPx } = useA4Overflow(printRef)

  /* ── Navigation entre modèles sans quitter l'aperçu ──────────────────────
     Les flèches font défiler la liste en boucle : on peut comparer tous les
     rendus avec ses propres données avant de télécharger. */
  const templateIdx  = Math.max(0, TEMPLATES.findIndex(t => t.id === template))
  const currentName  = TEMPLATES[templateIdx]?.name || 'Moderne'
  const canSwitch    = typeof onTemplateChange === 'function' && TEMPLATES.length > 1

  const switchTemplate = dir => {
    if (!canSwitch) return
    const next = (templateIdx + dir + TEMPLATES.length) % TEMPLATES.length
    onTemplateChange(TEMPLATES[next].id)
  }

  /* Flèches ← → du clavier : même geste que les boutons */
  useEffect(() => {
    if (!canSwitch) return
    const onKey = e => {
      if (e.target.matches?.('input, textarea, select')) return
      if (e.key === 'ArrowLeft')  switchTemplate(-1)
      if (e.key === 'ArrowRight') switchTemplate(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const handleDownload = async () => {
    /* Garde-fou : le bouton est déjà désactivé dans ce cas, mais on ne veut
       en aucun cas produire un PDF avec du contenu coupé. */
    if (isOverflowing) return

    setIsExporting(true)

    /* html2pdf est chargé ici, pas au montage : le bouton affiche déjà
       « Génération… » pendant le téléchargement du bundle. */
    let html2pdf
    try {
      html2pdf = await loadHtml2Pdf()
    } catch (err) {
      console.error('Chargement de html2pdf impossible :', err)
      alert("Le module de génération PDF n'a pas pu être chargé. Vérifie ta connexion et réessaie.")
      setIsExporting(false)
      return
    }

    const source    = document.getElementById('cv-to-print')
    const firstName = cvData.personal.firstName || 'Mon'
    const lastName  = cvData.personal.lastName  || 'CV'

    /* ── Toujours exactement une page A4 ─────────────────────────────────────
       Le format est figé à 210 × 297 mm : un CV tient sur une page, jamais
       davantage. La capture est bornée à A4_CAPTURE_HEIGHT_PX (1122 px) car
       html2pdf déduit la hauteur de page en pixels avec un Math.floor —
       1123 px donnaient 1 px de trop et une deuxième page blanche. Le pixel
       retiré tombe dans la marge basse du modèle, il n'emporte aucun texte. */
    const opt = {
      margin: 0,
      filename: `CV-${firstName}-${lastName}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        height: A4_CAPTURE_HEIGHT_PX,
        windowHeight: A4_CAPTURE_HEIGHT_PX,
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    }

    try {
      /* ── Correction du cadrage horizontal ────────────────────────────────
         html2pdf construit son conteneur de capture en millimètres
         (210.002 mm ≈ 793,7 px) puis le centre avec « margin: auto ».
         Nos modèles font exactement 794 px : ils débordaient de 0,3 px et le
         centrage décalait tout le CV d'environ 7 px vers la droite, d'où la
         bande blanche visible à gauche sur les modèles à colonne colorée.
         On impose donc au conteneur la largeur réelle en pixels, sans
         centrage : le CV retombe pile à x = 0. */
      const pdf = await html2pdf().set(opt).from(source)
        .toContainer()
        .then(function fixContainerWidth() {
          this.prop.container.style.width  = A4_WIDTH_PX + 'px'
          this.prop.container.style.margin = '0'
        })
        .toCanvas().toImg().toPdf().get('pdf')

      pdf.save(opt.filename)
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

          {/* ── Changement de modèle sans quitter l'aperçu ────────── */}
          {canSwitch ? (
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <TemplateArrow dir="prev" onClick={() => switchTemplate(-1)} />
              <div className="text-center min-w-0 px-1">
                <p className="text-[9px] font-bold text-driftwood uppercase tracking-wider leading-none">
                  Modèle {templateIdx + 1}/{TEMPLATES.length}
                </p>
                <p className="text-sm font-extrabold text-walnut truncate leading-tight mt-1">
                  {currentName}
                </p>
              </div>
              <TemplateArrow dir="next" onClick={() => switchTemplate(1)} />
            </div>
          ) : (
            <p className="text-sm font-extrabold text-walnut hidden sm:block">
              Prévisualisation du CV
            </p>
          )}

          {/* Télécharger — bloqué tant que le CV déborde de la page */}
          <button
            onClick={handleDownload}
            disabled={isExporting || isOverflowing}
            title={isOverflowing ? 'Ton CV dépasse une page A4 : réduis la taille du texte' : undefined}
            className={`btn-primary text-sm px-5 py-2.5 rounded-xl gap-2 ${isOverflowing ? 'opacity-50 cursor-not-allowed' : ''}`}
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

      {/* ── Alerte dépassement de page ──────────────────────────── */}
      {isOverflowing && (
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4">
          <A4OverflowWarning
            overflowPercent={overflowPercent}
            heightPx={heightPx}
            fontScale={fontScale}
            onFontScaleChange={onFontScaleChange}
          />
        </div>
      )}

      {/* ── Aperçu du CV ────────────────────────────────────────── */}
      {/* flex-1 flex-col justify-center : centre verticalement le CV quand il est court,
          laisse défiler naturellement quand il dépasse la hauteur du viewport */}
      <div className="flex-1 flex flex-col justify-center items-center py-8 px-4">
        <div style={{ position: 'relative', boxShadow: '0 8px 40px rgba(58, 51, 43, 0.18)', borderRadius: '4px' }}>
          <div id="cv-to-print" ref={printRef} style={{ width: '794px', background: '#fff' }}>
            <TemplateComponent cvData={cvData} accentColor={accentColor} fontScale={fontScale} bulletStyle={bulletStyle} photoEnabled={photoEnabled} sectionOrder={sectionOrder} />
          </div>

          {/* Repère « fin de la page A4 » : montre exactement ce qui déborde.
              pointer-events: none pour ne pas gêner la sélection du texte. */}
          {isOverflowing && (
            <div
              aria-hidden="true"
              style={{
                position: 'absolute', left: 0, right: 0, top: A4_HEIGHT_PX + 'px',
                borderTop: '2px dashed #E8431E', pointerEvents: 'none',
              }}
            >
              <span style={{
                position: 'absolute', right: 0, top: '4px',
                background: '#E8431E', color: '#fff',
                fontSize: '11px', fontWeight: 800, padding: '2px 8px',
                borderRadius: '0 0 6px 6px', whiteSpace: 'nowrap',
              }}>
                Fin de la page A4
              </span>
            </div>
          )}
        </div>

        {canSwitch && (
          <p className="mt-4 text-xs text-driftwood font-semibold text-center">
            Utilise les flèches en haut (ou ← → au clavier) pour voir ton CV dans un autre modèle.
          </p>
        )}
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

/* ── Flèche de navigation entre modèles ─────────────────────────────────── */
function TemplateArrow({ dir, onClick }) {
  const label = dir === 'prev' ? 'Modèle précédent' : 'Modèle suivant'
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-xl border border-warmtan bg-warmbeige text-walnut hover:bg-cream hover:border-rust hover:text-rust active:scale-90 transition-all duration-150"
    >
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.8}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d={dir === 'prev' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'}
        />
      </svg>
    </button>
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
