/* ─── PhotoCropper ──────────────────────────────────────────────────────────
   Modal de recadrage photo.
   - Affiche l'image dans un cercle de preview via CSS transform
   - Drag (souris + touch) pour repositionner
   - Slider de zoom
   - Confirmer → canvas crop → base64 jpeg retourné via onConfirm
─────────────────────────────────────────────────────────────────────────── */
import { useState, useRef, useEffect } from 'react'

const CROP_SIZE = 240

export default function PhotoCropper({ file, onConfirm, onCancel }) {
  const [imageSrc, setImageSrc]   = useState(null)
  const [scale,    setScale]      = useState(1)
  const [pos,      setPos]        = useState({ x: 0, y: 0 })
  const imgRef     = useRef(null)
  const isDragging = useRef(false)
  const dragStart  = useRef({ x: 0, y: 0, posX: 0, posY: 0 })
  const posRef     = useRef({ x: 0, y: 0 })

  // Sync pos to ref for event handlers that have stale closures
  useEffect(() => { posRef.current = pos }, [pos])

  // Load file → data URL
  useEffect(() => {
    const reader = new FileReader()
    reader.onload = e => setImageSrc(e.target.result)
    reader.readAsDataURL(file)
  }, [file])

  // On image load: auto-scale to cover the crop circle
  const handleImageLoad = () => {
    const img = imgRef.current
    if (!img) return
    const cover = Math.max(CROP_SIZE / img.naturalWidth, CROP_SIZE / img.naturalHeight)
    setScale(Math.max(cover * 1.05, 0.5))
    setPos({ x: 0, y: 0 })
  }

  // Document-level drag listeners (avoids losing drag on fast mouse moves)
  useEffect(() => {
    const onMove = (e) => {
      if (!isDragging.current) return
      const cx = e.touches ? e.touches[0].clientX : e.clientX
      const cy = e.touches ? e.touches[0].clientY : e.clientY
      setPos({
        x: dragStart.current.posX + (cx - dragStart.current.x),
        y: dragStart.current.posY + (cy - dragStart.current.y),
      })
    }
    const onUp = () => { isDragging.current = false }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup',   onUp)
    document.addEventListener('touchmove', onMove, { passive: false })
    document.addEventListener('touchend',  onUp)
    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup',   onUp)
      document.removeEventListener('touchmove', onMove)
      document.removeEventListener('touchend',  onUp)
    }
  }, [])

  const startDrag = (cx, cy) => {
    isDragging.current = true
    dragStart.current  = { x: cx, y: cy, posX: posRef.current.x, posY: posRef.current.y }
  }

  // Produce the final cropped image (square canvas, circular clip)
  const handleConfirm = () => {
    const img = imgRef.current
    if (!img || !imageSrc) return

    const OUT = 400
    const canvas = document.createElement('canvas')
    canvas.width  = OUT
    canvas.height = OUT
    const ctx = canvas.getContext('2d')

    // Clip to circle
    ctx.beginPath()
    ctx.arc(OUT / 2, OUT / 2, OUT / 2, 0, Math.PI * 2)
    ctx.clip()

    // Map display coords to source coords
    // Display: image center at (CROP_SIZE/2 + pos.x, CROP_SIZE/2 + pos.y), scale = scale
    const imgW = img.naturalWidth  * scale
    const imgH = img.naturalHeight * scale
    const imgLeft = (CROP_SIZE - imgW) / 2 + pos.x
    const imgTop  = (CROP_SIZE - imgH) / 2 + pos.y

    const srcX = -imgLeft / scale
    const srcY = -imgTop  / scale
    const srcW =  CROP_SIZE / scale
    const srcH =  CROP_SIZE / scale

    ctx.drawImage(img, srcX, srcY, srcW, srcH, 0, 0, OUT, OUT)
    onConfirm(canvas.toDataURL('image/jpeg', 0.88))
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={e => { if (e.target === e.currentTarget) onCancel() }}
    >
      <div className="bg-parchment rounded-2xl shadow-card p-6 w-80 mx-4">

        {/* Title */}
        <h3 className="font-extrabold text-walnut text-lg mb-1">Cadrer la photo</h3>
        <p className="text-xs text-driftwood mb-4">Glisse pour repositionner · Zoom avec le curseur</p>

        {/* Crop circle */}
        <div className="flex justify-center mb-4">
          <div
            style={{
              width:        CROP_SIZE,
              height:       CROP_SIZE,
              borderRadius: '50%',
              overflow:     'hidden',
              cursor:       'grab',
              userSelect:   'none',
              border:       '3px solid rgba(244,123,54,0.6)',
              background:   '#e5e7eb',
              position:     'relative',
            }}
            onMouseDown={e => { e.preventDefault(); startDrag(e.clientX, e.clientY) }}
            onTouchStart={e => { const t = e.touches[0]; startDrag(t.clientX, t.clientY) }}
          >
            {imageSrc && (
              <img
                ref={imgRef}
                src={imageSrc}
                onLoad={handleImageLoad}
                draggable={false}
                alt="Aperçu"
                style={{
                  position:        'absolute',
                  top:             '50%',
                  left:            '50%',
                  transform:       `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px)) scale(${scale})`,
                  transformOrigin: 'center center',
                  pointerEvents:   'none',
                  maxWidth:        'none',
                  userSelect:      'none',
                }}
              />
            )}
          </div>
        </div>

        {/* Zoom slider */}
        <div className="mb-5">
          <div className="flex justify-between mb-1.5">
            <span className="text-[10px] font-bold text-driftwood uppercase tracking-wider">Zoom</span>
            <span className="text-[10px] font-bold text-driftwood">{Math.round(scale * 100)}%</span>
          </div>
          <input
            type="range"
            min={0.3}
            max={4}
            step={0.05}
            value={scale}
            onChange={e => setScale(Number(e.target.value))}
            className="w-full"
            style={{ accentColor: '#F47B36' }}
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 bg-warmbeige text-driftwood text-sm font-bold rounded-xl border border-warmtan hover:bg-warmtan transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 px-4 py-2.5 text-white text-sm font-extrabold rounded-xl transition-all active:translate-y-[2px]"
            style={{ background: '#F47B36', boxShadow: '0 3px 0 #D9621C' }}
          >
            Confirmer
          </button>
        </div>
      </div>
    </div>
  )
}
