/* ─── LivePreviewPanel ────────────────────────────────────────────────────────
   Panneau de prévisualisation live du CV — affiché à droite du formulaire
   sur desktop. Scale dynamique via ResizeObserver pour s'adapter à la
   largeur du panneau.
─────────────────────────────────────────────────────────────────────────── */
import { useRef, useState, useEffect } from 'react'
import { templateMap } from '../templates/templateMap'

export default function LivePreviewPanel({ cvData, template }) {
  const containerRef = useRef(null)
  const [scale, setScale]   = useState(0.55)

  const TemplateComponent = templateMap[template] || templateMap.moderne

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const update = () => {
      const w = el.clientWidth
      if (w > 0) setScale((w - 32) / 794) // 16px padding each side
    }

    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Hauteur screen de la div wrapper = hauteur A4 (1123px) × scale
  const wrapperHeight = Math.ceil(1123 * scale)

  return (
    <div className="h-full flex flex-col bg-slate-50/80">
      {/* Header */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 py-2.5 bg-white border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Aperçu en direct</span>
        </div>
        <span className="text-xs text-slate-400">Se met à jour en temps réel</span>
      </div>

      {/* Scrollable preview area */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4"
        style={{ scrollbarWidth: 'thin', scrollbarColor: '#cbd5e1 transparent' }}
      >
        {/* Wrapper qui réserve la bonne hauteur une fois scalé */}
        <div style={{ position: 'relative', width: '100%', height: `${wrapperHeight}px`, marginBottom: '8px' }}>
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '794px',
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
              borderRadius: '2px',
            }}
          >
            <TemplateComponent cvData={cvData} />
          </div>
        </div>
      </div>
    </div>
  )
}
