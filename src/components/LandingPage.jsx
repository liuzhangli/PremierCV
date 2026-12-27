import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Footer from './Footer'
import './LandingPage.css'

const STEPS = [
  {
    title: 'Choisis un modèle',
    description: 'Neuf modèles pour le lycée, les études, l’alternance ou un premier emploi.',
  },
  {
    title: 'Renseigne ton parcours',
    description: 'Complète le formulaire à ton rythme et vois ton CV prendre forme en direct.',
  },
  {
    title: 'Télécharge ton CV',
    description: 'Récupère ton CV en PDF, prêt à être envoyé avec ta candidature.',
  },
]

const GUIDES = [
  { slug: 'cv-lyceen', title: 'CV lycéen', description: 'Pour un premier stage ou un job d’été.' },
  { slug: 'cv-parcoursup', title: 'CV Parcoursup', description: 'Pour compléter ton dossier post-bac.' },
  { slug: 'cv-alternance', title: 'CV alternance', description: 'Pour candidater à une entreprise en alternance.' },
  { slug: 'cv-bts', title: 'CV BTS', description: 'Pour présenter ta formation et trouver un stage.' },
  { slug: 'cv-etudiant', title: 'CV étudiant', description: 'Pour une licence, un master ou un stage.' },
  { slug: 'cv-sans-experience', title: 'CV sans expérience', description: 'Pour valoriser tes projets et tes compétences.' },
  { slug: 'cv-premier-emploi', title: 'CV premier emploi', description: 'Pour entrer dans la vie active après ton diplôme.' },
  { slug: 'cv-job-etudiant', title: 'CV job étudiant', description: 'Pour travailler à côté de tes études.' },
  { slug: 'cv-job-ete', title: 'CV job d’été', description: 'Pour postuler à un emploi saisonnier.' },
  { slug: 'cv-stage-3eme', title: 'CV stage de 3e', description: 'Pour trouver ton stage d’observation.' },
]

const clampProgress = value => Math.min(1, Math.max(0, value))

function useLandingParallax(heroRef, finaleRef) {
  useEffect(() => {
    const hero = heroRef.current
    const finale = finaleRef.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = null
    let previousHeroProgress
    let previousFinaleProgress

    function update() {
      frame = null
      const heroProgress = reducedMotion.matches ? 0 : clampProgress(window.scrollY / (hero.offsetHeight * 0.6))
      const finaleProgress = reducedMotion.matches ? 0.5 : clampProgress(
        (window.innerHeight - finale.getBoundingClientRect().top) / (window.innerHeight + finale.offsetHeight),
      )

      if (heroProgress !== previousHeroProgress) {
        hero.style.setProperty('--hero-progress', heroProgress)
        previousHeroProgress = heroProgress
      }
      if (finaleProgress !== previousFinaleProgress) {
        finale.style.setProperty('--finale-progress', finaleProgress)
        previousFinaleProgress = finaleProgress
      }
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(update)
    }

    function onScrollOrResize() {
      if (!reducedMotion.matches) scheduleUpdate()
    }

    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize)
    reducedMotion.addEventListener('change', scheduleUpdate)
    scheduleUpdate()

    return () => {
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      reducedMotion.removeEventListener('change', scheduleUpdate)
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [heroRef, finaleRef])
}

function CreateCVLink({ dark = false }) {
  return (
    <Link
      to="/creer-mon-cv"
      className={`landing-action ${dark ? 'landing-action--dark' : ''}`}
    >
      Faire mon CV
    </Link>
  )
}

export default function LandingPage({ onNavigate }) {
  const heroRef = useRef(null)
  const finaleRef = useRef(null)
  useLandingParallax(heroRef, finaleRef)

  return (
    <div className="landing-page min-h-screen bg-parchment font-sans text-walnut">
      <header className="border-b border-warmtan">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-4 sm:px-8">
          <Link to="/" className="inline-flex items-center gap-2.5 text-base font-extrabold tracking-tight">
            <img src="/ant.svg" alt="" className="h-9 w-9 shrink-0" draggable="false" />
            Premier CV
          </Link>
          <nav aria-label="Navigation principale" className="flex items-center gap-4 text-sm font-semibold text-espresso sm:gap-7">
            <Link to="/exemples-cv" className="py-2 transition-colors hover:text-rust-dark">Exemples</Link>
            <button type="button" onClick={() => onNavigate('tips')} className="py-2 transition-colors hover:text-rust-dark">
              Conseils
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section ref={heroRef} aria-labelledby="accueil-titre" className="landing-hero px-5 pb-12 pt-9 text-center sm:px-8 sm:pb-20 sm:pt-12">
          <div aria-hidden="true" className="landing-hero__wash" />
          <div aria-hidden="true" className="landing-hero__arcs" />
          <div className="relative isolate mx-auto max-w-3xl">
            <div aria-hidden="true" className="landing-hero__art">
              <div className="landing-hero__sun" />
              <img src="/ant.svg" alt="" width="148" height="148" className="landing-hero__ant" draggable="false" />
            </div>
            <h1 id="accueil-titre" className="text-[clamp(2.25rem,6.4vw,4.25rem)] font-extrabold leading-[1.06] tracking-[-0.055em]">
              Ton premier CV,{' '}
              <span className="landing-accent block">en quelques minutes</span>
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-espresso sm:text-lg">
              Choisis un modèle, complète ton parcours et télécharge ton CV en PDF gratuitement, sans inscription.
            </p>
            <div className="mt-7 sm:mt-8">
              <CreateCVLink />
            </div>
            <a href="#etapes-titre" className="landing-scroll-link mt-5 inline-flex items-center gap-2 py-2 text-sm font-semibold sm:mt-6">
              Comment ça marche <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section aria-labelledby="etapes-titre" className="landing-steps px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 id="etapes-titre" className="scroll-mt-6 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Crée ton CV en trois étapes
            </h2>
            <ol className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4">
              {STEPS.map(({ title, description }, index) => (
                <li key={title} className="landing-step flex items-start gap-4 rounded-2xl p-5 sm:p-6">
                  <span aria-hidden="true" className="landing-step__number inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="pt-1 text-base font-bold leading-snug">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-espresso">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="guides-titre" className="px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
              <div>
                <h2 id="guides-titre" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Un CV adapté à ta situation
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-espresso sm:text-base">
                  Des exemples et des conseils pour ta prochaine candidature.
                </p>
              </div>
              <Link to="/exemples-cv" className="landing-accent py-2 text-sm font-bold underline decoration-warmtan underline-offset-4 hover:decoration-current">
                Tous les exemples de CV <span aria-hidden="true">→</span>
              </Link>
            </div>

            <ul className="mt-5 grid gap-x-8 sm:mt-7 sm:grid-cols-2">
              {GUIDES.map(({ slug, title, description }) => (
                <li key={slug} className="border-b border-warmtan">
                  <Link
                    to={`/${slug}`}
                    className="landing-guide group flex h-full items-center justify-between gap-4 rounded-md py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust-dark"
                  >
                    <span>
                      <span className="block font-bold transition-colors group-hover:text-rust-dark">{title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-espresso">{description}</span>
                    </span>
                    <span aria-hidden="true" className="landing-guide__arrow inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full">→</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="landing-tips mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:mt-10 sm:flex-row sm:items-center sm:p-6">
              <div>
                <h3 className="text-lg font-bold">Tu ne sais pas quoi écrire ?</h3>
                <p className="mt-1 text-sm leading-relaxed text-espresso">
                  Notre guide t’aide à choisir les bonnes rubriques et à présenter ton parcours.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('tips')}
                className="shrink-0 rounded-lg border border-warmtan bg-parchment px-4 py-2.5 text-sm font-bold text-walnut transition-colors hover:border-rust-dark hover:text-rust-dark"
              >
                Lire les conseils
              </button>
            </div>
          </div>
        </section>

        <section ref={finaleRef} aria-labelledby="creer-titre" className="landing-finale px-5 py-12 text-center sm:px-8 sm:py-16">
          <div aria-hidden="true" className="landing-finale__art" />
          <div className="relative">
            <h2 id="creer-titre" className="text-2xl font-extrabold tracking-tight sm:text-3xl">Prêt à faire ton CV ?</h2>
            <div className="mt-6">
              <CreateCVLink dark />
            </div>
          </div>
        </section>
      </main>

      <div className="mx-auto max-w-5xl px-5 [&_footer]:mt-0 [&_footer]:border-t-0 [&_footer_button]:text-espresso [&_footer_p]:text-espresso">
        <Footer onNavigate={onNavigate} />
      </div>
    </div>
  )
}
