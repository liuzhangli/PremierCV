/* ─── Footer ─────────────────────────────────────────────────────────────── */
export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-6 pt-6 border-t border-warmtan">
      <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        {[
          ['landing', 'Accueil'],
          ['tips',    'Conseils CV'],
          ['faq',     'FAQ'],
          ['legal',   'Mentions légales'],
          ['privacy', 'Confidentialité'],
        ].map(([page, label]) => (
          <button
            key={page}
            onClick={() => onNavigate(page)}
            className="text-xs font-bold text-driftwood hover:text-rust transition-colors duration-150"
          >
            {label}
          </button>
        ))}
      </nav>
      <p className="mt-3 pb-6 text-center text-xs text-driftwood font-semibold">
        © {year} premiercv.fr — Outil gratuit de création de CV
      </p>
    </footer>
  )
}
