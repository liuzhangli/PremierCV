/* ─── SectionCard ──────────────────────────────────────────────────────────────
   Carte partagée par toutes les sections du formulaire.
   Design : fond parchemin, bordure beige, icône dans une bulle chaude,
   halo orange au focus (via .section-card CSS).
─────────────────────────────────────────────────────────────────────────── */
export default function SectionCard({ icon, title, subtitle, children }) {
  return (
    <section className="section-card bg-parchment rounded-2xl border border-warmtan shadow-soft overflow-hidden">

      {/* ── En-tête ───────────────────────────────────────── */}
      <div className="px-5 py-4 border-b border-warmtan flex items-center gap-3.5">
        {/* Bulle icône — warmbeige, pas de couleur criarde */}
        <div className="w-9 h-9 rounded-xl bg-warmbeige flex items-center justify-center flex-shrink-0 text-lg border border-warmtan">
          {icon}
        </div>
        <div className="min-w-0">
          <h3 className="font-extrabold text-walnut text-[15px] leading-tight tracking-tight">{title}</h3>
          {subtitle && (
            <p className="text-xs text-driftwood font-medium mt-0.5 leading-snug">{subtitle}</p>
          )}
        </div>
      </div>

      {/* ── Corps ─────────────────────────────────────────── */}
      <div className="p-5 sm:p-6">{children}</div>

    </section>
  )
}
