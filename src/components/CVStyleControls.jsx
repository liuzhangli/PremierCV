/* ─── CVStyleControls ─────────────────────────────────────────────────────────
   Barre de personnalisation du style du CV.
   Deux contrôles : couleur accent (8 swatches) + taille de police (3 boutons).
   Placée entre CVProgressBar et le formulaire, visuelle compacte.
──────────────────────────────────────────────────────────────────────────── */

const COLORS = [
  { label: 'Indigo',  value: '#4338ca' },
  { label: 'Marine',  value: '#185FA5' },
  { label: 'Teal',    value: '#1D9E75' },
  { label: 'Forêt',   value: '#1A6B47' },
  { label: 'Violet',  value: '#534AB7' },
  { label: 'Corail',  value: '#E05D44' },
  { label: 'Ardoise', value: '#475569' },
  { label: 'Caramel', value: '#B45309' },
]

const FONT_SIZES = [
  { label: 'A−', value: 0.88, title: 'Texte réduit'  },
  { label: 'A',  value: 1.0,  title: 'Taille normale' },
  { label: 'A⁺', value: 1.12, title: 'Texte agrandi'  },
]

export default function CVStyleControls({ accentColor, fontScale, onColorChange, onFontScaleChange }) {
  return (
    <div className="flex-shrink-0 bg-parchment border-b border-warmtan px-4 sm:px-6 py-2.5 flex items-center gap-4 sm:gap-6 flex-wrap">

      {/* ── Couleur ──────────────────────────────────────────── */}
      <div className="flex items-center gap-2.5">
        <span className="text-[10px] font-bold text-driftwood uppercase tracking-wider whitespace-nowrap select-none">
          Couleur
        </span>
        <div className="flex gap-1.5 items-center">
          {COLORS.map(col => {
            const selected = accentColor === col.value
            return (
              <button
                key={col.value}
                title={col.label}
                onClick={() => onColorChange(col.value)}
                aria-pressed={selected}
                className="w-[18px] h-[18px] rounded-full transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-rust"
                style={{
                  background: col.value,
                  boxShadow: selected
                    ? `0 0 0 2px white, 0 0 0 3.5px ${col.value}`
                    : '0 1px 3px rgba(0,0,0,0.18)',
                  transform: selected ? 'scale(1.28)' : 'scale(1)',
                }}
              />
            )
          })}
        </div>
      </div>

      {/* ── Séparateur ───────────────────────────────────────── */}
      <div className="hidden sm:block w-px h-4 bg-warmtan self-center" />

      {/* ── Taille de police ─────────────────────────────────── */}
      <div className="flex items-center gap-2.5">
        <span className="text-[10px] font-bold text-driftwood uppercase tracking-wider whitespace-nowrap select-none">
          Taille
        </span>
        <div className="flex gap-1">
          {FONT_SIZES.map(f => (
            <button
              key={f.value}
              title={f.title}
              onClick={() => onFontScaleChange(f.value)}
              aria-pressed={fontScale === f.value}
              className={`px-2.5 py-[3px] rounded-lg text-xs font-bold transition-all duration-100 border ${
                fontScale === f.value
                  ? 'bg-walnut text-parchment border-walnut'
                  : 'bg-warmbeige text-driftwood border-warmtan hover:bg-warmtan'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
