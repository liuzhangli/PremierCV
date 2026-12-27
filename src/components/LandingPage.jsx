import { Link } from 'react-router-dom'
import Footer from './Footer'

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

function CreateCVLink() {
  return (
    <Link
      to="/creer-mon-cv"
      className="inline-flex min-h-12 min-w-44 items-center justify-center rounded-xl bg-rust-dark px-8 py-3.5 text-base font-bold text-white transition-colors hover:bg-walnut focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust-dark"
    >
      Faire mon CV
    </Link>
  )
}

export default function LandingPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-parchment font-sans text-walnut">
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
        <section aria-labelledby="accueil-titre" className="px-5 pb-16 pt-12 text-center sm:px-8 sm:pb-24 sm:pt-16">
          <div className="mx-auto max-w-3xl">
            <img src="/ant.svg" alt="" className="mx-auto mb-5 h-24 w-24 sm:mb-7 sm:h-32 sm:w-32" draggable="false" />
            <h1 id="accueil-titre" className="text-[clamp(2.25rem,6.4vw,4.25rem)] font-extrabold leading-[1.06] tracking-[-0.055em]">
              Ton premier CV,{' '}
              <span className="block text-rust-dark">en quelques minutes</span>
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-espresso sm:text-lg">
              Choisis un modèle, complète ton parcours et télécharge ton CV en PDF gratuitement, sans inscription.
            </p>
            <div className="mt-8 sm:mt-9">
              <CreateCVLink />
            </div>
          </div>
        </section>

        <section aria-labelledby="etapes-titre" className="border-y border-warmtan bg-cream px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 id="etapes-titre" className="text-center text-2xl font-extrabold tracking-tight sm:text-3xl">
              Crée ton CV en trois étapes
            </h2>
            <ol className="mt-8 grid divide-y divide-warmtan rounded-2xl border border-warmtan bg-parchment sm:mt-10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {STEPS.map(({ title, description }, index) => (
                <li key={title} className="flex items-start gap-4 p-5 sm:p-6">
                  <span aria-hidden="true" className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream text-sm font-extrabold text-rust-dark">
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
              <Link to="/exemples-cv" className="py-2 text-sm font-bold text-rust-dark underline decoration-warmtan underline-offset-4 hover:decoration-current">
                Tous les exemples de CV <span aria-hidden="true">→</span>
              </Link>
            </div>

            <ul className="mt-5 grid gap-x-8 sm:mt-7 sm:grid-cols-2">
              {GUIDES.map(({ slug, title, description }) => (
                <li key={slug} className="border-b border-warmtan">
                  <Link
                    to={`/${slug}`}
                    className="group flex h-full items-center justify-between gap-4 rounded-md py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust-dark"
                  >
                    <span>
                      <span className="block font-bold transition-colors group-hover:text-rust-dark">{title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-espresso">{description}</span>
                    </span>
                    <span aria-hidden="true" className="shrink-0 text-rust-dark">→</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-warmtan bg-cream p-5 sm:mt-10 sm:flex-row sm:items-center sm:p-6">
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

        <section aria-labelledby="creer-titre" className="border-y border-warmtan bg-cream px-5 py-12 text-center sm:px-8 sm:py-16">
          <h2 id="creer-titre" className="text-2xl font-extrabold tracking-tight sm:text-3xl">Prêt à faire ton CV ?</h2>
          <div className="mt-6">
            <CreateCVLink />
          </div>
        </section>
      </main>

      <div className="mx-auto max-w-5xl px-5 [&_footer]:mt-0 [&_footer]:border-t-0 [&_footer_button]:text-espresso [&_footer_p]:text-espresso">
        <Footer onNavigate={onNavigate} />
      </div>
    </div>
  )
}
