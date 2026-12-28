/* ─── /exemples-cv — Galerie de tous les guides de CV ───────────────────── */
import { Link } from 'react-router-dom'
import GuidePageHeader from '../components/GuidePageHeader'
import { SEO_PAGES, SEO_PAGE_LABELS } from '../data/seoPages'
import { usePageMeta } from '../utils/usePageMeta'

export default function ExemplesPage() {
  usePageMeta('/exemples-cv')

  return (
    <div className="min-h-screen bg-cream font-nunito">

      <GuidePageHeader />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="article-hero py-14 sm:py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-rust mb-3">Guides & exemples</p>
          <h1 className="editorial-title mb-5 text-3xl leading-tight text-walnut sm:text-5xl">
            Exemples de CV gratuits<br />pour tous les profils
          </h1>
          <p className="text-base text-espresso font-medium max-w-2xl mx-auto mb-8 leading-relaxed">
            Lycéen, étudiant BTS, alternant, chercheur d'emploi — retrouve le guide qui correspond à ta situation,
            avec des conseils concrets, des exemples de phrases et un modèle à télécharger.
          </p>
          <Link
            to="/creer-mon-cv"
            className="btn-primary article-cta"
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
          <h2 className="editorial-title mb-8 text-center text-2xl text-walnut sm:text-3xl">
            Tous nos guides de CV
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SEO_PAGES.map(page => (
              <Link
                key={page.slug}
                to={`/${page.slug}`}
                className="group flex flex-col gap-3 rounded-lg border border-warmtan bg-cream p-6 hover:border-rust"
              >
                {page.badge && (
                  <span
                    className="self-start rounded-full bg-rust-light px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-rust-dark"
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
      <section className="site-closing py-14 sm:py-20 px-4">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="editorial-title mb-4 text-3xl sm:text-4xl">
            Prêt(e) à créer ton CV ?
          </h2>
          <p className="font-medium mb-8 leading-relaxed">
            Tu as lu le guide — maintenant passe à l'action. 15 minutes et ton CV est téléchargeable en PDF.
          </p>
          <Link
            to="/creer-mon-cv"
            className="btn-primary article-cta"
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
        <p className="mt-3 pb-6 text-center text-xs text-driftwood font-semibold">
          © {new Date().getFullYear()} premiercv.fr — Outil gratuit de création de CV
        </p>
      </footer>
    </div>
  )
}
