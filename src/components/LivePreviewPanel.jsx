/* ─── LivePreviewPanel ────────────────────────────────────────────────────────
   Panneau de prévisualisation live du CV — colonne droite desktop.
   Design : fond warmbeige, en-tête parchment.

   Affiche aussi l'alerte « dépasse une page A4 » : mieux vaut la voir en
   saisissant que la découvrir au moment de télécharger.
─────────────────────────────────────────────────────────────────────────── */
import { useRef, useState, useEffect } from 'react'
import { templateMap } from '../templates/templateMap'
import A4OverflowWarning from './A4OverflowWarning'
import { A4_WIDTH_PX, A4_HEIGHT_PX, useA4Overflow } from '../utils/a4'

export default function LivePreviewPanel({ cvData, template, accentColor, fontScale, setFontScale, bulletStyle, photoEnabled, sectionOrder = [] }) {
  const containerRef = useRef(null)
  const printRef     = useRef(null)
  const [scale, setScale] = useState(0.55)

  const TemplateComponent = templateMap[template] || templateMap.moderne
  const { isOverflowing, overflowPercent, heightPx } = useA4Overflow(printRef)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => {
      const w = el.clientWidth
      if (w > 0) setScale((w - 32) / A4_WIDTH_PX)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  /* La miniature est mise à l'échelle : sa hauteur réservée doit suivre le
     contenu réel, sinon un CV trop long serait tronqué dans le panneau. */
  const wrapperHeight = Math.ceil(Math.max(heightPx, A4_HEIGHT_PX) * scale)

  return (
    <div className="h-full flex flex-col bg-warmbeige">

      {/* En-tête */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 py-2.5 bg-parchment border-b border-warmtan">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isOverflowing ? 'bg-rust' : 'bg-rust animate-pulse'}`} />
          <span className="text-xs font-extrabold text-walnut uppercase tracking-wider">Aperçu en direct</span>
        </div>
        <span className="text-xs font-semibold" style={{ color: isOverflowing ? '#C73518' : undefined }}>
          {isOverflowing
            ? `${overflowPercent} % de trop`
            : <span className="text-driftwood">Tient sur une page</span>}
        </span>
      </div>

      {/* Zone de prévisualisation */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 custom-scroll"
      >
        {isOverflowing && (
          <div className="mb-3">
            <A4OverflowWarning
              compact
              overflowPercent={overflowPercent}
              heightPx={heightPx}
              fontScale={fontScale}
              onFontScaleChange={setFontScale}
            />
          </div>
        )}

        <div style={{ position: 'relative', width: '100%', height: `${wrapperHeight}px`, marginBottom: '8px' }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, width: `${A4_WIDTH_PX}px`,
            transform: `scale(${scale})`, transformOrigin: 'top left',
            boxShadow: '0 8px 32px rgba(58, 51, 43, 0.15)',
            borderRadius: '4px',
          }}>
            <div ref={printRef}>
              <TemplateComponent cvData={cvData} accentColor={accentColor} fontScale={fontScale} bulletStyle={bulletStyle} photoEnabled={photoEnabled} sectionOrder={sectionOrder} />
            </div>

            {/* Repère de fin de page, à l'échelle de la miniature */}
            {isOverflowing && (
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute', left: 0, right: 0, top: A4_HEIGHT_PX + 'px',
                  borderTop: '2px dashed #E8431E', pointerEvents: 'none',
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
