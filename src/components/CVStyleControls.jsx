/* ─── CVStyleControls ─────────────────────────────────────────────────────────
   Barre de personnalisation du style du CV.
   Trois panneaux : couleur accent (24 swatches + picker) · taille de police
   (slider 75→140 %) · photo (upload + toggle + recadrage).
──────────────────────────────────────────────────────────────────────────── */
import { useRef, useState } from 'react'
import PhotoCropper from './PhotoCropper'
import { BULLET_STYLES } from '../templates/shared'

/* ── Palette « couleurs de CV » ───────────────────────────────────────────────
   Volontairement sobre : noir, quatre bleus, quatre gris. Ce sont les teintes
   qui passent partout en recrutement et qui restent lisibles à l'impression
   noir et blanc. Toute autre teinte reste accessible via « Couleur libre ».
─────────────────────────────────────────────────────────────────────────── */
const COLORS = [
  { label: 'Noir',            value: '#111111' },

  { label: 'Bleu nuit',       value: '#0B2545' },
  { label: 'Bleu marine',     value: '#1B3A6B' },
  { label: 'Bleu classique',  value: '#1D4ED8' },
  { label: 'Bleu clair',      value: '#3B82F6' },

  { label: 'Gris anthracite', value: '#26292E' },
  { label: 'Gris ardoise',    value: '#3F4650' },
  { label: 'Gris moyen',      value: '#5B6470' },
  { label: 'Gris clair',      value: '#828B98' },
]

/* ── Composant principal ──────────────────────────────────────────────────── */
export default function CVStyleControls({
  accentColor, fontScale,
  onColorChange, onFontScaleChange,
  bulletStyle = 'disc', onBulletStyleChange,
  photo, photoEnabled,
  onPhotoChange, onPhotoEnabledChange,
}) {
  const fileInputRef   = useRef(null)
  const colorInputRef  = useRef(null)
  const [cropFile, setCropFile] = useState(null)
  const [showColors, setShowColors] = useState(false)
  const [showBullets, setShowBullets] = useState(false)

  const currentBullet = BULLET_STYLES.find(b => b.id === bulletStyle) || BULLET_STYLES[0]

  const pct = Math.round(fontScale * 100)

  /* Photo workflow */
  const handleFileSelect = e => {
    const f = e.target.files[0]
    if (f) setCropFile(f)
    e.target.value = ''
  }

  const handleCropConfirm = dataUrl => {
    onPhotoChange(dataUrl)
    onPhotoEnabledChange(true)
    setCropFile(null)
  }

  /* Custom color picker */
  const handleCustomColor = e => {
    onColorChange(e.target.value)
    setShowColors(false)
  }

  return (
    <>
      <div className="flex-shrink-0 bg-parchment border-b border-warmtan px-4 sm:px-5 py-2 flex items-center gap-3 sm:gap-5 flex-wrap relative z-30">

        {/* ── Couleur ──────────────────────────────────────────── */}
        <div className="relative">
          <button
            onClick={() => setShowColors(v => !v)}
            className="flex items-center gap-2 group"
            title="Choisir la couleur d'accent"
          >
            <span className="text-[10px] font-bold text-driftwood uppercase tracking-wider whitespace-nowrap select-none">
              Couleur
            </span>
            <div
              className="w-5 h-5 rounded-full border-2 border-white shadow-sm transition-transform group-hover:scale-110"
              style={{ background: accentColor || '#4338ca', boxShadow: `0 0 0 1.5px ${accentColor || '#4338ca'}40` }}
            />
            <svg className={`w-3 h-3 text-driftwood transition-transform ${showColors ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Dropdown palette */}
          {showColors && (
            <div
              className="absolute top-full left-0 mt-2 bg-parchment border border-warmtan rounded-2xl shadow-card p-3 z-50"
              style={{ minWidth: '200px' }}
            >
              {/* 9 teintes sobres : noir, 4 bleus, 4 gris */}
              <div className="grid gap-2 mb-3" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
                {COLORS.map(col => {
                  const selected = accentColor === col.value
                  return (
                    <button
                      key={col.value}
                      title={col.label}
                      onClick={() => { onColorChange(col.value); setShowColors(false) }}
                      aria-pressed={selected}
                      className="w-7 h-7 rounded-full transition-all duration-150 focus:outline-none"
                      style={{
                        background: col.value,
                        boxShadow: selected
                          ? `0 0 0 2px white, 0 0 0 3.5px ${col.value}`
                          : '0 1px 3px rgba(0,0,0,0.2)',
                        transform: selected ? 'scale(1.2)' : 'scale(1)',
                      }}
                    />
                  )
                })}
              </div>

              {/* Custom color picker */}
              <div className="border-t border-warmtan pt-2.5 flex items-center gap-2">
                <span className="text-[10px] font-bold text-driftwood uppercase tracking-wider whitespace-nowrap">
                  Couleur libre
                </span>
                <input
                  ref={colorInputRef}
                  type="color"
                  defaultValue={accentColor || '#4338ca'}
                  onChange={handleCustomColor}
                  className="w-7 h-7 rounded-lg border border-warmtan cursor-pointer flex-shrink-0"
                  style={{ padding: '1px' }}
                  title="Choisir une couleur personnalisée"
                />
                <span className="text-[10px] text-driftwood/60 font-mono">{accentColor}</span>
              </div>
            </div>
          )}
        </div>

        {/* ── Séparateur ───────────────────────────────────────── */}
        <div className="hidden sm:block w-px h-4 bg-warmtan self-center flex-shrink-0" />

        {/* ── Style de puces ───────────────────────────────────────
            S'applique à toutes les zones de description du CV.
        ────────────────────────────────────────────────────────── */}
        <div className="relative">
          <button
            onClick={() => setShowBullets(v => !v)}
            className="flex items-center gap-2 group"
            title="Choisir le style des puces"
          >
            <span className="text-[10px] font-bold text-driftwood uppercase tracking-wider whitespace-nowrap select-none">
              Puces
            </span>
            <span
              className="w-6 h-5 rounded-md border border-warmtan bg-warmbeige flex items-center justify-center text-walnut leading-none transition-transform group-hover:scale-110"
              style={{ fontSize: currentBullet.id === 'none' ? '11px' : '9px' }}
            >
              {currentBullet.preview}
            </span>
            <svg className={`w-3 h-3 text-driftwood transition-transform ${showBullets ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showBullets && (
            <div className="absolute top-full left-0 mt-2 bg-parchment border border-warmtan rounded-2xl shadow-card p-1.5 z-50 w-44">
              {BULLET_STYLES.map(b => {
                const selected = b.id === currentBullet.id
                return (
                  <button
                    key={b.id}
                    onClick={() => { onBulletStyleChange?.(b.id); setShowBullets(false) }}
                    aria-pressed={selected}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition-colors duration-150 ${
                      selected ? 'bg-warmbeige text-rust' : 'text-walnut hover:bg-warmbeige'
                    }`}
                  >
                    <span className="w-4 text-center text-[10px] leading-none flex-shrink-0">{b.preview}</span>
                    <span className="text-xs font-bold">{b.label}</span>
                    {selected && (
                      <svg className="w-3.5 h-3.5 ml-auto flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* ── Séparateur ───────────────────────────────────────── */}
        <div className="hidden sm:block w-px h-4 bg-warmtan self-center flex-shrink-0" />

        {/* ── Taille de police ─────────────────────────────────── */}
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] font-bold text-driftwood uppercase tracking-wider whitespace-nowrap select-none hidden sm:block">
            Taille
          </span>
          <span className="text-[10px] font-bold text-driftwood uppercase tracking-wider whitespace-nowrap select-none sm:hidden">
            A
          </span>
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-bold text-driftwood/50 select-none">75%</span>
            <input
              type="range"
              min={0.75}
              max={1.40}
              step={0.05}
              value={fontScale}
              onChange={e => onFontScaleChange(Number(e.target.value))}
              className="w-24 sm:w-32 cursor-pointer"
              style={{ accentColor: '#F47B36' }}
              title={`Taille du texte : ${pct}%`}
            />
            <span className="text-[9px] font-bold text-driftwood/50 select-none">140%</span>
          </div>
          <span
            className="text-[10px] font-bold rounded-md px-1.5 py-0.5 min-w-[34px] text-center select-none"
            style={{ background: 'rgba(244,123,54,0.12)', color: '#F47B36' }}
          >
            {pct}%
          </span>
        </div>

        {/* ── Séparateur ───────────────────────────────────────── */}
        <div className="hidden sm:block w-px h-4 bg-warmtan self-center flex-shrink-0" />

        {/* ── Photo ─────────────────────────────────────────────── */}
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] font-bold text-driftwood uppercase tracking-wider whitespace-nowrap select-none">
            Photo
          </span>

          {photo ? (
            /* Photo chargée — miniature + toggle + changer */
            <div className="flex items-center gap-2">
              {/* Miniature cliquable pour recadrer */}
              <button
                onClick={() => fileInputRef.current?.click()}
                title="Changer la photo"
                className="relative group"
              >
                <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-warmtan group-hover:border-rust transition-colors">
                  <img src={photo} alt="Photo" className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/30 flex items-center justify-center transition-all">
                  <svg className="w-3 h-3 text-white opacity-0 group-hover:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </button>

              {/* Toggle on/off */}
              <button
                onClick={() => onPhotoEnabledChange(!photoEnabled)}
                title={photoEnabled ? 'Masquer la photo' : 'Afficher la photo'}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 focus:outline-none flex-shrink-0 ${photoEnabled ? 'bg-rust' : 'bg-warmtan'}`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform duration-200 ${photoEnabled ? 'translate-x-4' : 'translate-x-1'}`}
                />
              </button>

              {/* Supprimer */}
              <button
                onClick={() => { onPhotoChange(null); onPhotoEnabledChange(false) }}
                title="Supprimer la photo"
                className="text-driftwood hover:text-rust transition-colors p-0.5"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ) : (
            /* Pas de photo — bouton d'upload */
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold text-driftwood bg-warmbeige border border-warmtan hover:bg-warmtan hover:text-walnut transition-all duration-150"
            >
              <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Ajouter
            </button>
          )}

          {/* Input file caché */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileSelect}
          />
        </div>
      </div>

      {/* Fermer les menus déroulants si clic en dehors */}
      {(showColors || showBullets) && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => { setShowColors(false); setShowBullets(false) }}
        />
      )}

      {/* Modal de recadrage */}
      {cropFile && (
        <PhotoCropper
          file={cropFile}
          onConfirm={handleCropConfirm}
          onCancel={() => setCropFile(null)}
        />
      )}
    </>
  )
}
