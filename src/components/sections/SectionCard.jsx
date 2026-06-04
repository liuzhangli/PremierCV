/* ─── SectionCard ──────────────────────────────────────────────────────────────
   Wrapper partagé par toutes les sections du formulaire.

   Design :
   • Fond blanc, bordure ardoise très légère
   • Icône dans une bulle bleue douce — visible et accueillante
   • focus-within : légère lueur bleue pour guider l'œil pendant la saisie
   • Classe CSS section-card définie dans index.css
─────────────────────────────────────────────────────────────────────────── */
export default function SectionCard({ icon, title, subtitle, children }) {
  return (
    <section className="section-card bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

      {/* ── En-tête de la section ──────────────────────────────── */}
      <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3.5">

        {/* Icône dans une bulle — repère visuel clair */}
        <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 text-lg">
          {icon}
        </div>

        <div className="min-w-0">
          <h3 className="font-semibold text-slate-800 text-base leading-tight">{title}</h3>
          {subtitle && (
            <p className="text-xs text-slate-400 mt-0.5 leading-snug">{subtitle}</p>
          )}
        </div>
      </div>

      {/* ── Corps ─────────────────────────────────────────────────── */}
      <div className="p-5 sm:p-6">{children}</div>

    </section>
  )
}
