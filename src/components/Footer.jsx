/* ─── Footer ───────────────────────────────────────────────────────────────────
   Footer minimaliste avec liens légaux + copyright.
   Utilisé dans la colonne scrollable de CVForm.
─────────────────────────────────────────────────────────────────────────── */
export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-6 pt-6 border-t border-slate-200">
      <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <button
          onClick={() => onNavigate('faq')}
          className="text-xs text-slate-400 hover:text-blue-600 transition-colors duration-150 font-medium"
        >
          FAQ
        </button>
        <span className="text-slate-200 text-xs select-none">|</span>
        <button
          onClick={() => onNavigate('legal')}
          className="text-xs text-slate-400 hover:text-blue-600 transition-colors duration-150 font-medium"
        >
          Mentions légales
        </button>
        <span className="text-slate-200 text-xs select-none">|</span>
        <button
          onClick={() => onNavigate('privacy')}
          className="text-xs text-slate-400 hover:text-blue-600 transition-colors duration-150 font-medium"
        >
          Politique de confidentialité
        </button>
      </nav>
      <p className="mt-3 pb-6 text-center text-xs text-slate-300">
        © {year} premiercv.fr — Outil gratuit de création de CV
      </p>
    </footer>
  )
}
