/* ─── SectionCard ──────────────────────────────────────────────────────────────
   Carte partagée par toutes les sections du formulaire.
   Design : fond parchemin, bordure beige, icône dans une bulle chaude,
   halo orange au focus (via .section-card CSS).

   Si un SectionReorderProvider englobe la carte, deux flèches ↑/↓ apparaissent
   dans l'en-tête pour déplacer la section dans le CV.
─────────────────────────────────────────────────────────────────────────── */
import { useSectionReorder } from './SectionReorderContext'

export default function SectionCard({ icon, title, subtitle, children }) {
  const reorder = useSectionReorder()

  return (
    <section className="section-card bg-parchment rounded-2xl border border-warmtan shadow-soft overflow-hidden">

      {/* ── En-tête ───────────────────────────────────────── */}
      <div className="px-5 py-4 border-b border-warmtan flex items-center gap-3.5">
        {/* Bulle icône — warmbeige, pas de couleur criarde */}
        <div className="w-9 h-9 rounded-xl bg-warmbeige flex items-center justify-center flex-shrink-0 text-lg border border-warmtan">
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-extrabold text-walnut text-[15px] leading-tight tracking-tight">{title}</h3>
          {subtitle && (
            <p className="text-xs text-driftwood font-medium mt-0.5 leading-snug">{subtitle}</p>
          )}
        </div>

        {/* ── Flèches de réorganisation ─────────────────── */}
        {reorder && (
          <div className="flex items-center gap-1 flex-shrink-0">
            <ReorderArrow
              dir="up"
              disabled={!reorder.canMoveUp}
              onClick={reorder.onMoveUp}
              label={`Déplacer « ${title} » vers le haut`}
            />
            <ReorderArrow
              dir="down"
              disabled={!reorder.canMoveDown}
              onClick={reorder.onMoveDown}
              label={`Déplacer « ${title} » vers le bas`}
            />
          </div>
        )}
      </div>

      {/* ── Corps ─────────────────────────────────────────── */}
      <div className="p-5 sm:p-6">{children}</div>

    </section>
  )
}

/* ── Flèche ↑ / ↓ ─────────────────────────────────────────────────────────────
   40 px sur mobile (cible tactile confortable), 32 px à partir de sm.
   flex-shrink-0 est indispensable : sans lui, l'en-tête serré des petits
   écrans comprime les boutons et la cible tactile rétrécit.
─────────────────────────────────────────────────────────────────────────── */
function ReorderArrow({ dir, disabled, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`
        w-10 h-10 sm:w-8 sm:h-8 flex-shrink-0 flex items-center justify-center rounded-xl border transition-all duration-150
        ${disabled
          ? 'border-transparent text-warmtan cursor-not-allowed'
          : 'border-warmtan bg-warmbeige text-walnut hover:bg-cream hover:border-rust hover:text-rust active:scale-90 cursor-pointer'}
      `}
    >
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.8}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d={dir === 'up' ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'}
        />
      </svg>
    </button>
  )
}
