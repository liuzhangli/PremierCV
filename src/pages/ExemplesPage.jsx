/* ─── /exemples-cv — Galerie de tous les guides de CV ───────────────────── */
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SEO_PAGES, SEO_PAGE_LABELS } from '../data/seoPages'

export default function ExemplesPage() {
  useEffect(() => {
    const prev = { title: document.title }
    document.title = 'Exemples de CV gratuits pour débutants – Tous nos guides | PremierCV'
    const descEl = document.querySelector('meta[name="description"]')
    const prevDesc = descEl?.content
    if (descEl) descEl.content = 'Retrouve tous nos guides et exemples de CV gratuits : lycéen, BTS, alternance, Parcoursup, premier emploi et plus. Crée le tien en quelques minutes.'
    return () => {
      document.title = prev.title
      if (descEl && prevDesc) descEl.content = prevDesc
    }
  }, [])

  return (
    <div className="min-h-screen bg-cream font-nunito">

      {/* ── Header ──────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-parchment border-b border-warmtan shadow-soft">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2.5 no-underline">
            <img src="/ant.svg" alt="PremierCV" className="w-10 h-10 flex-shrink-0" draggable="false" />
            <div>
              <div className="text-[15px] font-extrabold text-walnut leading-none tracking-tight">Premier CV</div>
              <div className="text-xs text-driftwood mt-0.5 hidden sm:block font-medium">Ton premier CV, simple et rapide</div>
            </div>
          </Link>
          <Link
            to="/creer-mon-cv"
            className="btn-primary text-[13px] sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl no-underline"
          >
            Faire mon CV
          </Link>
        </div>
      </header>

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section
        className="py-14 sm:py-20 px-4"
        style={{ background: 'radial-gradient(ellipse at 50% -10%, #F1E7D6 0%, #FAF5EC 60%)' }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-rust mb-3">Guides & exemples</p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-walnut leading-tight tracking-tight mb-5">
            Exemples de CV gratuits<br />pour tous les profils
          </h1>
          <p className="text-base text-espresso font-medium max-w-2xl mx-auto mb-8 leading-relaxed">
            Lycéen, étudiant BTS, alternant, chercheur d'emploi — retrouve le guide qui correspond à ta situation,
            avec des conseils concrets, des exemples de phrases et un modèle à télécharger.
          </p>
          <Link
            to="/creer-mon-cv"
            className="inline-flex items-center gap-2 font-extrabold text-white rounded-2xl text-[16px] px-8 py-4 no-underline transition-all duration-100 active:translate-y-[3px]"
            style={{ background: '#F47B36', boxShadow: '0 5px 0 #D9621C, 0 10px 32px rgba(244,123,54,0.35)' }}
          >
            <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Créer mon CV maintenant
          </Link>
        </div>
      </section>

      {/* ── Grille des guides ─────────────────────────────────────── */}
      <section className="py-12 sm:py-16 px-4 bg-parchment border-t border-warmtan">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-extrabold text-walnut tracking-tight mb-8 text-center">
            Tous nos guides de CV
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SEO_PAGES.map(page => (
              <Link
                key={page.slug}
                to={`/${page.slug}`}
                className="group bg-cream border border-warmtan rounded-2xl p-6 shadow-soft hover:shadow-card-up hover:-translate-y-0.5 transition-all duration-200 no-underline flex flex-col gap-3"
              >
                {page.badge && (
                  <span
                    className="self-start text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide"
                    style={{ background: 'rgba(244,123,54,0.10)', color: '#F47B36' }}
                  >
                    {page.badge}
                  </span>
                )}
                <div className="font-extrabold text-walnut text-[16px] leading-snug group-hover:text-rust transition-colors">
                  {SEO_PAGE_LABELS[page.slug]}
                </div>
                <div className="text-[13px] text-driftwood leading-relaxed line-clamp-3 flex-1">
                  {page.intro?.[0]}
                </div>
                <div className="flex items-center gap-1.5 text-rust text-xs font-bold mt-1">
                  Lire le guide
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA final ─────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 px-4 bg-walnut border-t border-walnut">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl font-extrabold text-parchment tracking-tight mb-4">
            Prêt(e) à créer ton CV ?
          </h2>
          <p className="text-parchment/60 font-medium mb-8 leading-relaxed">
            Tu as lu le guide — maintenant passe à l'action. 15 minutes et ton CV est téléchargeable en PDF.
          </p>
          <Link
            to="/creer-mon-cv"
            className="inline-flex items-center gap-2 font-extrabold text-white rounded-2xl text-[16px] px-8 py-4 no-underline transition-all duration-100 active:translate-y-[3px]"
            style={{ background: '#F47B36', boxShadow: '0 5px 0 #D9621C, 0 10px 32px rgba(244,123,54,0.35)' }}
          >
            Créer mon CV gratuitement
          </Link>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer className="mt-6 pt-6 border-t border-warmtan bg-cream">
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4">
          {[['/', 'Accueil'], ['/exemples-cv', 'Exemples de CV'], ['/', 'FAQ']].map(([href, label]) => (
            <Link key={label} to={href} className="text-xs font-bold text-driftwood hover:text-rust transition-colors no-underline">
              {label}
            </Link>
          ))}
        </nav>
        <p className="mt-3 pb-6 text-center text-xs text-warmtan font-semibold">
          © {new Date().getFullYear()} premiercv.fr — Outil gratuit de création de CV
        </p>
      </footer>
    </div>
  )
}
