/* ─── LivePreviewPanel ────────────────────────────────────────────────────────
   Panneau de prévisualisation live du CV — colonne droite desktop.
   Design : fond warmbeige, en-tête parchment.
─────────────────────────────────────────────────────────────────────────── */
import { useRef, useState, useEffect } from 'react'
import { templateMap } from '../templates/templateMap'

export default function LivePreviewPanel({ cvData, template, accentColor, fontScale, bulletStyle, photoEnabled, sectionOrder = [] }) {
  const containerRef = useRef(null)
  const [scale, setScale] = useState(0.55)

  const TemplateComponent = templateMap[template] || templateMap.moderne

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => {
      const w = el.clientWidth
      if (w > 0) setScale((w - 32) / 794)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const wrapperHeight = Math.ceil(1123 * scale)

  return (
    <div className="h-full flex flex-col bg-warmbeige">

      {/* En-tête */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 py-2.5 bg-parchment border-b border-warmtan">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-rust animate-pulse" />
          <span className="text-xs font-extrabold text-walnut uppercase tracking-wider">Aperçu en direct</span>
        </div>
        <span className="text-xs text-driftwood font-semibold">Se met à jour en temps réel</span>
      </div>

      {/* Zone de prévisualisation */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 custom-scroll"
      >
        <div style={{ position: 'relative', width: '100%', height: `${wrapperHeight}px`, marginBottom: '8px' }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, width: '794px',
            transform: `scale(${scale})`, transformOrigin: 'top left',
            boxShadow: '0 8px 32px rgba(58, 51, 43, 0.15)',
            borderRadius: '4px',
          }}>
            <TemplateComponent cvData={cvData} accentColor={accentColor} fontScale={fontScale} bulletStyle={bulletStyle} photoEnabled={photoEnabled} sectionOrder={sectionOrder} />
          </div>
        </div>
      </div>
    </div>
  )
}
