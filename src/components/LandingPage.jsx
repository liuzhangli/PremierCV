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
    description: 'Récupère ton CV en PDF, prêt à joindre à ta candidature.',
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

// Back to front. Each sheet has a position on the desk and its own scroll speed.
const SHEETS = [
  { id: '06', x: 52, y: 7, width: 19, angle: 24, speed: 0.57, drift: -220, turn: -20 },
  { id: '04', x: 72, y: 1, width: 22, angle: -19, speed: 0.42, drift: 138, turn: 25 },
  { id: '07', x: 96, y: 15, width: 23, angle: 29, speed: 0.63, drift: 270, turn: 21 },
  { id: '08', x: 59, y: 48, width: 21, angle: -32, speed: 0.40, drift: -410, turn: -23 },
  { id: '09', x: 96, y: 47, width: 21, angle: -14, speed: 0.49, drift: 352, turn: -18 },
  { id: '05', x: 64, y: 88, width: 23, angle: 17, speed: 0.38, drift: -310, turn: 28 },
  { id: '03', x: 91, y: 92, width: 24, angle: 25, speed: 0.53, drift: 260, turn: 29 },
  { id: '01', x: 75, y: 40, width: 23, angle: 16, speed: 0.22, drift: 248, turn: 31 },
  { id: '02', x: 78, y: 65, width: 22, angle: -18, speed: 0.08, drift: -302, turn: -28 },
]

function useDeskParallax(heroRef) {
  useEffect(() => {
    const hero = heroRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = null
    let previousScroll
    let previousProgress

    function renderFrame() {
      frame = null
      const height = hero.offsetHeight
      const scroll = motion.matches ? 0 : Math.min(height, Math.max(0, window.scrollY))
      const progress = height ? scroll / height : 0

      if (scroll !== previousScroll || progress !== previousProgress) {
        hero.style.setProperty('--desk-scroll', scroll + 'px')
        hero.style.setProperty('--desk-progress', progress)
        previousScroll = scroll
        previousProgress = progress
      }
    }

    function scheduleFrame() {
      if (frame === null) frame = window.requestAnimationFrame(renderFrame)
    }

    function onScroll() {
      if (!motion.matches) scheduleFrame()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', scheduleFrame)
    motion.addEventListener('change', scheduleFrame)
    scheduleFrame()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', scheduleFrame)
      motion.removeEventListener('change', scheduleFrame)
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [heroRef])
}

function DeskScene() {
  return (
    <div className="home-desk" aria-hidden="true">
      <picture className="home-desk__photo">
        <source media="(max-width: 640px)" srcSet="/accueil/bureau-cv-mobile.webp" />
        <img src="/accueil/bureau-cv.webp" alt="" fetchpriority="high" />
      </picture>

      <div className="home-desk__papers">
        {SHEETS.map(({ id, x, y, width, angle, speed, drift, turn }) => (
          <img
            key={id}
            src={'/accueil/cv-' + id + '.webp'}
            alt=""
            width="532"
            height="752"
            decoding="async"
            draggable="false"
            className="home-desk__sheet"
            style={{
              '--sheet-x': x + '%',
              '--sheet-y': y + '%',
              '--sheet-width': width + '%',
              '--sheet-angle': angle + 'deg',
              '--sheet-speed': speed,
              '--sheet-drift': drift + 'px',
              '--sheet-turn': turn + 'deg',
            }}
          />
        ))}
      </div>
      <div className="home-desk__shade" />
    </div>
  )
}

function CreateCVLink() {
  return (
    <Link to="/creer-mon-cv" className="home-cta">
      Faire mon CV <span aria-hidden="true">→</span>
    </Link>
  )
}

export default function LandingPage({ onNavigate }) {
  const heroRef = useRef(null)
  const stepsRef = useRef(null)
  useDeskParallax(heroRef)

  function revealSteps(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    stepsRef.current.focus({ preventScroll: true })
    stepsRef.current.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  return (
    <div className="premier-home min-h-screen font-sans">
      <main>
        <section ref={heroRef} className="home-hero" aria-labelledby="accueil-titre">
          <DeskScene />

          <header className="home-header">
            <Link to="/" className="home-wordmark">
              Premier<span>CV</span>
            </Link>
            <nav aria-label="Navigation principale" className="home-nav">
              <Link to="/exemples-cv">Exemples</Link>
              <button type="button" onClick={() => onNavigate('tips')}>Conseils</button>
              <Link to="/creer-mon-cv" className="home-nav__create">
                Créer un CV <span aria-hidden="true">↗</span>
              </Link>
            </nav>
          </header>

          <div className="home-hero__body">
            <div className="home-hero__copy">
              <h1 id="accueil-titre" className="home-hero__title">
                Ton premier{' '}<span>CV.</span>
              </h1>
              <p>
                Choisis un modèle, complète ton parcours et télécharge ton CV en PDF.
                Gratuit, sans inscription.
              </p>
              <CreateCVLink />
            </div>
          </div>

          <div className="home-hero__foot">
            <Link to="#etapes-titre" className="home-scroll" onClick={revealSteps} aria-label="Comment ça marche">
              <span className="home-scroll__arrow" aria-hidden="true">↓</span>
              <span className="home-scroll__label">Comment ça marche</span>
            </Link>
          </div>
        </section>

        <section aria-labelledby="etapes-titre" className="home-process home-section">
          <div className="home-shell home-process__grid">
            <div>
              <h2 id="etapes-titre" ref={stepsRef} tabIndex={-1} className="home-display">
                Du premier mot <em>au PDF.</em>
              </h2>
              <p className="home-intro">Crée ton CV en trois étapes, même sans expérience professionnelle.</p>
            </div>

            <ol className="home-steps">
              {STEPS.map(({ title, description }, index) => (
                <li key={title}>
                  <span aria-hidden="true" className="home-step__number">0{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="guides-titre" className="home-guides home-section">
          <div className="home-shell">
            <div className="home-guides__heading">
              <div>
                <h2 id="guides-titre" className="home-display">Un CV pour <em>ta situation.</em></h2>
                <p className="home-intro">Trouve un exemple qui correspond à ta candidature.</p>
              </div>
              <Link to="/exemples-cv" className="home-text-link">
                Tous les exemples de CV <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <ul className="home-guides__grid">
              {GUIDES.map(({ slug, title, description }) => (
                <li key={slug}>
                  <Link to={'/' + slug}>
                    <span>
                      <strong>{title}</strong>
                      <span>{description}</span>
                    </span>
                    <span className="home-guide__arrow" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="home-tips">
              <div>
                <h3>Tu ne sais pas quoi écrire ?</h3>
                <p>Le guide t’aide à choisir tes rubriques et à présenter ton parcours.</p>
              </div>
              <button type="button" onClick={() => onNavigate('tips')} className="home-text-link">
                Lire les conseils <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </section>

        <section aria-labelledby="creer-titre" className="home-finale home-section">
          <div className="home-shell home-finale__inner">
            <h2 id="creer-titre" className="home-display">Prêt à faire ton CV ?</h2>
            <CreateCVLink />
          </div>
        </section>
      </main>

      <div className="home-shell [&_footer]:mt-0 [&_footer]:border-t-0 [&_footer_button]:text-[#4a463e] [&_footer_p]:text-[#4a463e]">
        <Footer onNavigate={onNavigate} />
      </div>
    </div>
  )
}
