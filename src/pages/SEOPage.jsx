/* ─── SEOPage — Template réutilisable pour toutes les pages SEO ─────────────
   Reçoit un objet `data` depuis seoPages.js.
   Gère : titre/meta/canonical/schema dans le <head>, header sticky,
   breadcrumb, hero, sections de contenu, FAQ accordéon, liens internes,
   CTA final, footer.
─────────────────────────────────────────────────────────────────────────── */
import { useState } from 'react'
import { Link } from 'react-router-dom'
import GuidePageHeader from '../components/GuidePageHeader'
import { SEO_PAGES_MAP, SEO_PAGE_LABELS } from '../data/seoPages'
import { usePageMeta } from '../utils/usePageMeta'

/* ── FAQ accordéon ────────────────────────────────────────────────────── */
function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-warmtan rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        className="faq-question w-full flex items-start justify-between gap-3 px-5 py-4 text-left bg-cream hover:bg-rust-light"
      >
        <span className="font-bold text-walnut text-sm leading-snug">{q}</span>
        <svg
          aria-hidden="true"
          className={`w-4 h-4 text-rust flex-shrink-0 mt-0.5 ${open ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="px-5 pb-5 pt-2 text-sm text-driftwood leading-relaxed bg-cream border-t border-warmtan">
          {a}
        </div>
      )}
    </div>
  )
}

/* ── CTA Button ─────────────────────────────────────────────────────── */
function CTAButton({ children }) {
  return (
    <Link
      to="/creer-mon-cv"
      className="btn-primary article-cta"
    >
      <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      {children}
    </Link>
  )
}

/* ── Footer simplifié pour pages SEO ─────────────────────────────────── */
function SiteFooter() {
  const year = new Date().getFullYear()
  const links = [
    ['/', 'Accueil'],
    ['/exemples-cv', 'Exemples de CV'],
    ['/', 'Conseils CV'],
    ['/', 'FAQ'],
    ['/', 'Mentions légales'],
  ]
  return (
    <footer className="mt-6 pt-6 border-t border-warmtan bg-cream">
      <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4">
        {links.map(([href, label]) => (
          <Link
            key={label}
            to={href}
            className="text-xs font-bold text-driftwood hover:text-rust transition-colors duration-150 no-underline"
          >
            {label}
          </Link>
        ))}
      </nav>
      <p className="mt-3 pb-6 text-center text-xs text-driftwood font-semibold">
        © {year} premiercv.fr — Outil gratuit de création de CV
      </p>
    </footer>
  )
}

/* ── Page principale ─────────────────────────────────────────────────── */
export default function SEOPage({ data }) {
  usePageMeta(`/${data.slug}`)

  const relatedPages = (data.related ?? [])
    .map(slug => SEO_PAGES_MAP[slug])
    .filter(Boolean)

  return (
    <div className="min-h-screen bg-cream font-nunito">
      <GuidePageHeader />

      {/* ══ HERO ═════════════════════════════════════════════════════ */}
      <section className="article-hero py-14 sm:py-20 px-4">
        <div className="max-w-3xl mx-auto">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-driftwood font-medium mb-6">
            <Link to="/" className="hover:text-rust transition-colors no-underline">Accueil</Link>
            <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-walnut font-semibold">{SEO_PAGE_LABELS[data.slug] ?? data.h1}</span>
          </nav>

          {/* Badge */}
          {data.badge && (
            <div className="inline-flex items-center gap-1.5 mb-4">
              <span
                className="rounded-full bg-rust-light px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-rust-dark"
              >
                {data.badge}
              </span>
            </div>
          )}

          {/* H1 */}
          <h1 className="editorial-title mb-6 text-3xl leading-tight text-walnut sm:text-5xl">
            {data.h1}
          </h1>

          {/* Intro */}
          <div className="space-y-4 mb-8">
            {data.intro.map((para, i) => (
              <p key={i} className="text-base text-espresso leading-relaxed font-medium">{para}</p>
            ))}
          </div>

          {/* CTA */}
          <CTAButton>Créer mon CV gratuitement</CTAButton>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5">
            {['✓ 100 % gratuit', '✓ Sans inscription', '✓ PDF immédiat', '✓ 9 modèles'].map(b => (
              <span key={b} className="text-xs font-semibold text-driftwood">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ══ QUE METTRE ═══════════════════════════════════════════════ */}
      {data.whatToInclude && (
        <section className="py-12 sm:py-16 px-4 bg-parchment border-t border-warmtan">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl sm:text-2xl font-extrabold text-walnut tracking-tight mb-3">
              {data.whatToInclude.title}
            </h2>
            <p className="text-driftwood font-medium mb-8 leading-relaxed">{data.whatToInclude.intro}</p>
            <div className="space-y-3">
              {data.whatToInclude.items.map((item, i) => (
                <div
                  key={i}
                  className="flex gap-4 bg-cream border border-warmtan rounded-lg p-4"
                >
                  <div
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-vermilion text-xs font-bold text-walnut"
                  >
                    {i + 1}
                  </div>
                  <div>
                    <div className="font-extrabold text-walnut text-[14px] mb-1">{item.label}</div>
                    <div className="text-sm text-driftwood leading-relaxed">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══ PHRASE D'ACCROCHE ════════════════════════════════════════ */}
      {data.hookExample && (
        <section className="py-12 sm:py-16 px-4 bg-warmbeige border-t border-warmtan">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl sm:text-2xl font-extrabold text-walnut tracking-tight mb-8">
              {data.hookExample.title}
            </h2>
            <div className="space-y-4">
              {data.hookExample.examples.map((ex, i) => (
                <blockquote
                  key={i}
                  className="relative bg-cream border border-warmtan rounded-xl px-6 py-5 shadow-soft"
                >
                  <div
                    className="absolute left-0 top-5 bottom-5 w-1 rounded-full bg-vermilion"
                  />
                  <p className="text-[14px] text-walnut leading-relaxed italic font-medium">
                    "{ex}"
                  </p>
                </blockquote>
              ))}
            </div>
            <p className="mt-5 text-xs text-driftwood font-medium">
              Adapte ces exemples à ta situation personnelle. L'authenticité est toujours plus convaincante qu'un modèle générique.
            </p>
          </div>
        </section>
      )}

      {/* ══ COMPÉTENCES + ERREURS (2 colonnes sur desktop) ══════════ */}
      <section className="py-12 sm:py-16 px-4 bg-cream border-t border-warmtan">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12">

          {/* Compétences */}
          {data.skills && (
            <div>
              <h2 className="text-xl font-extrabold text-walnut tracking-tight mb-5">
                {data.skills.title}
              </h2>
              <ul className="space-y-3">
                {data.skills.items.map((skill, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-walnut font-medium">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-vermilion text-[10px] font-black text-walnut"
                    >
                      ✓
                    </span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Erreurs à éviter */}
          {data.mistakes && (
            <div>
              <h2 className="text-xl font-extrabold text-walnut tracking-tight mb-5">
                {data.mistakes.title}
              </h2>
              <ul className="space-y-4">
                {data.mistakes.items.map((m, i) => (
                  <li key={i} className="flex gap-3">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-terraclay text-[11px] font-black text-white"
                    >
                      ✗
                    </span>
                    <div>
                      <div className="text-[13px] font-bold text-walnut mb-0.5">{m.label}</div>
                      <div className="text-[13px] text-driftwood leading-relaxed">{m.desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ══ FAQ ══════════════════════════════════════════════════════ */}
      {data.faq?.length > 0 && (
        <section className="py-12 sm:py-16 px-4 bg-parchment border-t border-warmtan">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <p className="text-[10px] font-bold uppercase tracking-widest text-rust mb-2">Questions fréquentes</p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-walnut tracking-tight">
                Tout ce qu'il faut savoir
              </h2>
            </div>
            <div className="space-y-3">
              {data.faq.map((item, i) => (
                <FAQItem key={i} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══ PAGES SIMILAIRES ═════════════════════════════════════════ */}
      {relatedPages.length > 0 && (
        <section className="py-12 sm:py-16 px-4 bg-warmbeige border-t border-warmtan">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-xl sm:text-2xl font-extrabold text-walnut tracking-tight mb-8 text-center">
              Autres guides de CV
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedPages.map(page => (
                <Link
                  key={page.slug}
                  to={`/${page.slug}`}
                  className="group flex flex-col gap-2 rounded-lg border border-warmtan bg-parchment p-5 hover:border-rust"
                >
                  {page.badge && (
                    <span
                      className="self-start rounded-full bg-rust-light px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-rust-dark"
                    >
                      {page.badge}
                    </span>
                  )}
                  <div className="font-extrabold text-walnut text-[14px] leading-snug group-hover:text-rust transition-colors">
                    {SEO_PAGE_LABELS[page.slug]}
                  </div>
                  <div className="text-[12px] text-driftwood leading-relaxed line-clamp-2">
                    {page.intro?.[0]}
                  </div>
                  <div className="mt-auto flex items-center gap-1 text-rust text-xs font-bold">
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
      )}

      {/* ══ CTA FINAL ════════════════════════════════════════════════ */}
      <section className="site-closing py-16 sm:py-24 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="editorial-title mb-4 text-3xl sm:text-4xl">
            Prêt(e) à créer ton CV ?
          </h2>
          <p className="font-medium mb-10 leading-relaxed max-w-lg mx-auto">
            15 minutes suffisent. Choisis ton modèle parmi 9 disponibles, remplis tes informations,
            et télécharge ton CV en PDF. Gratuit, sans inscription.
          </p>
          <CTAButton>Créer mon CV maintenant — c'est gratuit</CTAButton>
          <p className="mt-5 text-xs font-semibold">
            Sans inscription · Sans email · PDF en un clic
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
