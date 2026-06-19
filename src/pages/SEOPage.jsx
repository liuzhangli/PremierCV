/* ─── SEOPage — Template réutilisable pour toutes les pages SEO ─────────────
   Reçoit un objet `data` depuis seoPages.js.
   Gère : titre/meta/canonical/schema dans le <head>, header sticky,
   breadcrumb, hero, sections de contenu, FAQ accordéon, liens internes,
   CTA final, footer.
─────────────────────────────────────────────────────────────────────────── */
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { SEO_PAGES_MAP, SEO_PAGE_LABELS } from '../data/seoPages'

/* ── Gestion du <head> ────────────────────────────────────────────────── */
function usePageMeta(data) {
  useEffect(() => {
    const prev = {
      title:     document.title,
      desc:      document.querySelector('meta[name="description"]')?.content,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
      ogTitle:   document.querySelector('meta[property="og:title"]')?.content,
      ogDesc:    document.querySelector('meta[property="og:description"]')?.content,
      ogUrl:     document.querySelector('meta[property="og:url"]')?.content,
    }

    const url = `https://premiercv.fr/${data.slug}`

    document.title = data.title

    const set = (sel, attr, val) => {
      const el = document.querySelector(sel)
      if (el) el.setAttribute(attr, val)
    }

    set('meta[name="description"]',         'content', data.description)
    set('link[rel="canonical"]',            'href',    url)
    set('meta[property="og:title"]',        'content', data.title)
    set('meta[property="og:description"]',  'content', data.description)
    set('meta[property="og:url"]',          'content', url)

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: data.faq.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    }

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://premiercv.fr' },
        { '@type': 'ListItem', position: 2, name: SEO_PAGE_LABELS[data.slug] ?? data.h1, item: url },
      ],
    }

    let el = document.getElementById('seo-page-schema')
    if (!el) {
      el = document.createElement('script')
      el.id = 'seo-page-schema'
      el.type = 'application/ld+json'
      document.head.appendChild(el)
    }
    el.textContent = JSON.stringify([faqSchema, breadcrumbSchema])

    return () => {
      document.title = prev.title
      set('meta[name="description"]',        'content', prev.desc      ?? '')
      set('link[rel="canonical"]',           'href',    prev.canonical ?? '')
      set('meta[property="og:title"]',       'content', prev.ogTitle   ?? '')
      set('meta[property="og:description"]', 'content', prev.ogDesc    ?? '')
      set('meta[property="og:url"]',         'content', prev.ogUrl     ?? '')
      document.getElementById('seo-page-schema')?.remove()
    }
  }, [data])
}

/* ── Header sticky ────────────────────────────────────────────────────── */
function SiteNav() {
  return (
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
  )
}

/* ── FAQ accordéon ────────────────────────────────────────────────────── */
function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-warmtan rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-start justify-between gap-3 px-5 py-4 text-left bg-cream hover:bg-warmbeige/60 transition-colors duration-150"
      >
        <span className="font-bold text-walnut text-sm leading-snug">{q}</span>
        <svg
          className={`w-4 h-4 text-driftwood flex-shrink-0 mt-0.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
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
function CTAButton({ children, size = 'md' }) {
  const cls = size === 'lg'
    ? 'text-[17px] px-10 py-4'
    : 'text-sm px-6 py-3'
  return (
    <Link
      to="/creer-mon-cv"
      className={`inline-flex items-center justify-center gap-2 font-extrabold text-white rounded-2xl transition-all duration-100 active:translate-y-[3px] no-underline ${cls}`}
      style={{
        background: '#F47B36',
        boxShadow: '0 5px 0 #D9621C, 0 10px 32px rgba(244,123,54,0.35)',
      }}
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
      <p className="mt-3 pb-6 text-center text-xs text-warmtan font-semibold">
        © {year} premiercv.fr — Outil gratuit de création de CV
      </p>
    </footer>
  )
}

/* ── Page principale ─────────────────────────────────────────────────── */
export default function SEOPage({ data }) {
  usePageMeta(data)

  const relatedPages = (data.related ?? [])
    .map(slug => SEO_PAGES_MAP[slug])
    .filter(Boolean)

  return (
    <div className="min-h-screen bg-cream font-nunito">
      <SiteNav />

      {/* ══ HERO ═════════════════════════════════════════════════════ */}
      <section
        className="py-14 sm:py-20 px-4"
        style={{ background: 'radial-gradient(ellipse at 50% -10%, #F1E7D6 0%, #FAF5EC 60%)' }}
      >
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
                className="text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wide"
                style={{ background: 'rgba(244,123,54,0.12)', color: '#F47B36' }}
              >
                {data.badge}
              </span>
            </div>
          )}

          {/* H1 */}
          <h1 className="text-2xl sm:text-4xl font-extrabold text-walnut leading-tight tracking-tight mb-6">
            {data.h1}
          </h1>

          {/* Intro */}
          <div className="space-y-4 mb-8">
            {data.intro.map((para, i) => (
              <p key={i} className="text-base text-espresso leading-relaxed font-medium">{para}</p>
            ))}
          </div>

          {/* CTA */}
          <CTAButton size="lg">Créer mon CV gratuitement</CTAButton>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5">
            {['✓ 100 % gratuit', '✓ Sans inscription', '✓ PDF immédiat', '✓ 9 modèles'].map(b => (
              <span key={b} className="text-xs font-semibold text-driftwood/70">{b}</span>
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
                  className="flex gap-4 bg-cream border border-warmtan rounded-xl p-4 shadow-soft hover:shadow-card-up hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-black text-white flex-shrink-0 mt-0.5"
                    style={{ background: '#F47B36', boxShadow: '0 2px 0 #D9621C' }}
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
                    className="absolute -left-0 top-5 bottom-5 w-1 rounded-full"
                    style={{ background: '#F47B36' }}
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
                      className="w-5 h-5 flex-shrink-0 mt-0.5 rounded-full flex items-center justify-center text-[10px] font-black text-white"
                      style={{ background: '#F47B36', boxShadow: '0 1px 0 #D9621C' }}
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
                      className="w-5 h-5 flex-shrink-0 mt-0.5 rounded-full flex items-center justify-center text-[11px] font-black text-white"
                      style={{ background: '#C0392B', boxShadow: '0 1px 0 #96281B' }}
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
                  className="group bg-cream border border-warmtan rounded-xl p-5 shadow-soft hover:shadow-card-up hover:-translate-y-0.5 transition-all duration-200 no-underline flex flex-col gap-2"
                >
                  {page.badge && (
                    <span
                      className="self-start text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide"
                      style={{ background: 'rgba(244,123,54,0.10)', color: '#F47B36' }}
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
      <section className="py-16 sm:py-24 px-4 bg-walnut border-t border-walnut">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-4xl mb-5">🏆</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-parchment tracking-tight mb-4">
            Prêt(e) à créer ton CV ?
          </h2>
          <p className="text-parchment/60 font-medium mb-10 leading-relaxed max-w-lg mx-auto">
            15 minutes suffisent. Choisis ton modèle parmi 9 disponibles, remplis tes informations,
            et télécharge ton CV en PDF. Gratuit, sans inscription.
          </p>
          <CTAButton size="lg">Créer mon CV maintenant — c'est gratuit</CTAButton>
          <p className="mt-5 text-parchment/40 text-xs font-semibold">
            Sans inscription · Sans email · PDF en un clic
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
