/* ─── LandingPage ──────────────────────────────────────────────────────────────
   Page d'accueil de PremierCV.
   Palette : cream/warmbeige/parchment + rust orange — cohérente avec le reste du site.
   Sections : Hero → Ce que ça apporte → Comment ça marche → Conseils → Profils → Situation → CTA final
──────────────────────────────────────────────────────────────────────────── */
import { Link } from 'react-router-dom'
import Footer from './Footer'

/* ─── Données ────────────────────────────────────────────────────────────── */

const TEMPLATES = [
  { name: 'Moderne',        accent: '#4338ca' },
  { name: 'Minimaliste',    accent: '#475569' },
  { name: 'Parcoursup',     accent: '#185FA5' },
  { name: 'Lycée Pro',      accent: '#2272AF' },
  { name: 'Alternance',     accent: '#1A6B47' },
  { name: 'BTS',            accent: '#1A3B6E' },
  { name: 'STMG',           accent: '#1C4E80' },
  { name: 'Job Étudiant',   accent: '#1D9E75' },
  { name: 'Premier Emploi', accent: '#534AB7' },
]

const FEATURES = [
  {
    icon: '🎨',
    title: '9 modèles de CV',
    desc: 'Lycéen, BTS, STMG, alternance, premier emploi… chaque modèle est adapté à ton profil et à ta situation.',
  },
  {
    icon: '👁️',
    title: 'Aperçu en direct',
    desc: 'Tu vois ton CV se construire en temps réel pendant que tu remplis le formulaire. Aucune surprise.',
  },
  {
    icon: '💡',
    title: 'Guide de conseils inclus',
    desc: 'Pas sûr(e) de quoi écrire ? Notre guide t\'explique tout : les rubriques, les erreurs à éviter, comment se présenter.',
  },
]

const STEPS = [
  {
    num: '1',
    icon: '🎨',
    title: 'Choisis un modèle',
    desc: '9 modèles pensés pour les débutants. Lycéen, BTS, alternance, premier emploi — il y en a un pour toi.',
  },
  {
    num: '2',
    icon: '✏️',
    title: 'Remplis tes infos',
    desc: 'Un formulaire simple, section par section. Pas de logiciel, pas de mise en page à gérer.',
  },
  {
    num: '3',
    icon: '📄',
    title: 'Télécharge en PDF',
    desc: 'Un bouton, un clic. Ton CV est prêt à envoyer, propre, lisible, et adapté au format recruteur.',
  },
]

const TIPS_SECTIONS = [
  { icon: '🚀', label: 'Commencer',     desc: "Par quoi démarrer quand on n'a rien" },
  { icon: '📋', label: 'Les rubriques', desc: '7 sections expliquées de A à Z' },
  { icon: '✍️', label: 'Rédiger',       desc: 'Les verbes qui donnent du poids à ton CV' },
  { icon: '🎨', label: 'Mise en page',  desc: 'Ce qui se lit bien et ce qui repousse' },
  { icon: '👥', label: 'Ton profil',    desc: 'Conseils personnalisés par type de candidature' },
]

const PROFILES = [
  { icon: '🏫', label: 'Lycéen(ne)' },
  { icon: '🎓', label: 'Étudiant(e)' },
  { icon: '📋', label: 'BTS / STMG' },
  { icon: '🔄', label: 'Alternance' },
  { icon: '💼', label: 'Stage' },
  { icon: '🚀', label: 'Premier emploi' },
  { icon: '📝', label: 'Parcoursup' },
]

/* ─── Bouton CTA principal — version "très visible" ───────────────────────
   C'est l'action n°1 de la page : il doit se repérer sans lire le texte.
   Taille et remplissage passent par des classes responsive, pas par un style
   inline fixe : à 23 px le libellé « Faire mon CV maintenant » déborde d'un
   écran de 375 px, d'où le palier mobile (19 px) et la pleine largeur.
─────────────────────────────────────────────────────────────────────────── */
function BigCTA({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="w-full sm:w-auto inline-flex items-center justify-center gap-3 font-extrabold text-white rounded-2xl transition-all duration-100 active:translate-y-[3px] text-[19px] sm:text-[23px] px-7 sm:px-14 py-5 sm:py-6"
      style={{
        background: '#F47B36',
        boxShadow: '0 6px 0 #D9621C, 0 12px 36px rgba(244,123,54,0.40)',
        letterSpacing: '-0.2px',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 7px 0 #D9621C, 0 16px 44px rgba(244,123,54,0.48)'
        e.currentTarget.style.transform = 'translateY(-1px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = '0 6px 0 #D9621C, 0 12px 36px rgba(244,123,54,0.40)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {children}
    </button>
  )
}

/* ─── Composant principal ─────────────────────────────────────────────────── */

export default function LandingPage({ onNavigate }) {
  return (
    <div className="min-h-screen font-nunito bg-cream">

      {/* ══ NAV ════════════════════════════════════════════════════ */}
      <header className="sticky top-0 z-50 bg-parchment border-b border-warmtan shadow-soft">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <img src="/ant.svg" alt="PremierCV" className="w-10 h-10 flex-shrink-0" draggable="false" />
            <div>
              <div className="text-[15px] font-extrabold text-walnut leading-none tracking-tight">Premier CV</div>
              <div className="text-xs text-driftwood mt-0.5 hidden sm:block font-medium">Ton premier CV, simple et rapide</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('tips')}
              className="btn-secondary text-[13px] px-3 sm:px-4 py-2 rounded-xl gap-1.5 hidden sm:flex"
            >
              💡 Conseils
            </button>
            <button
              onClick={() => onNavigate('form')}
              className="btn-primary text-[13px] sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl"
            >
              Faire mon CV
            </button>
          </div>
        </div>
      </header>

      {/* ══ HERO ═══════════════════════════════════════════════════
          Fond dégradé chaud — crème vers warmbeige.
          Pas de bleu : cohérent avec la palette du site.
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="py-16 sm:py-28 px-4"
        style={{ background: 'radial-gradient(ellipse at 50% -10%, #F1E7D6 0%, #FAF5EC 55%)' }}
      >
        <div className="max-w-3xl mx-auto text-center">

          {/* Mascotte */}
          <div className="flex justify-center mb-7">
            <img
              src="/ant.svg"
              alt=""
              className="w-24 h-24 sm:w-32 sm:h-32 drop-shadow-md"
              draggable="false"
            />
          </div>

          {/* Titre */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-walnut leading-tight tracking-tight mb-5">
            Ton premier CV,<br />
            <span className="text-rust">en quelques minutes</span>
          </h1>

          {/* Sous-titre */}
          <p className="text-base sm:text-lg text-espresso font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
            Choisis un modèle parmi les 9 disponibles, remplis tes informations pas à pas,
            et télécharge un CV propre en PDF. Gratuit, sans inscription, sans prise de tête.
          </p>

          {/* Boutons CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
            <BigCTA onClick={() => onNavigate('form')}>
              <svg className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Faire mon CV maintenant
            </BigCTA>
            <button
              onClick={() => onNavigate('tips')}
              className="text-driftwood hover:text-espresso font-semibold text-sm flex items-center justify-center gap-2 transition-colors duration-150 py-2 px-2"
            >
              💡 Voir les conseils
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Badges de confiance */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {['✓ 100 % gratuit', '✓ Sans inscription', '✓ PDF en un clic', '✓ 9 modèles'].map(b => (
              <span key={b} className="text-xs font-semibold text-driftwood/70">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CE QUE ÇA APPORTE ═══════════════════════════════════════ */}
      <section className="py-14 sm:py-20 px-4 bg-parchment border-t border-warmtan">
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-walnut tracking-tight mb-3">
              Tout ce qu'il te faut pour ton premier CV
            </h2>
            <p className="text-driftwood font-medium max-w-xl mx-auto leading-relaxed">
              PremierCV est pensé spécialement pour les débutants — lycéens, étudiants,
              jeunes diplômés — qui font leur CV pour la première fois.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {FEATURES.map(f => (
              <div
                key={f.title}
                className="bg-cream border border-warmtan rounded-2xl p-6 shadow-soft hover:shadow-card-up hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="w-12 h-12 bg-warmbeige border border-warmtan rounded-xl flex items-center justify-center text-2xl mb-4 shadow-soft">
                  {f.icon}
                </div>
                <h3 className="font-extrabold text-walnut text-[15px] mb-2 leading-tight">{f.title}</h3>
                <p className="text-driftwood text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ COMMENT ÇA MARCHE ════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 px-4 bg-warmbeige border-t border-warmtan">
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[10px] font-bold uppercase tracking-widest text-rust mb-2">Créer son CV</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-walnut tracking-tight mb-3">
              3 étapes, et ton CV est prêt
            </h2>
            <p className="text-driftwood font-medium max-w-xl mx-auto">
              Pas besoin de logiciel, de compte, ni de compétences en design. Juste remplir.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {STEPS.map((s, i) => (
              <div key={s.num} className="relative">
                {i < STEPS.length - 1 && (
                  <div className="hidden sm:flex absolute top-8 left-[calc(50%+36px)] right-[-50%] items-center z-0 pointer-events-none">
                    <div className="flex-1 h-px bg-warmtan" />
                    <svg className="w-3 h-3 text-warmtan flex-shrink-0" fill="currentColor" viewBox="0 0 8 8">
                      <polygon points="0,0 8,4 0,8" />
                    </svg>
                  </div>
                )}
                <div className="relative z-10 flex flex-col items-center text-center sm:px-2">
                  <div className="relative mb-4">
                    <div className="w-16 h-16 bg-parchment border-2 border-warmtan rounded-2xl flex items-center justify-center text-3xl shadow-soft">
                      {s.icon}
                    </div>
                    <div
                      className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black text-white"
                      style={{ background: '#F47B36', boxShadow: '0 2px 0 #D9621C' }}
                    >
                      {s.num}
                    </div>
                  </div>
                  <h3 className="font-extrabold text-walnut text-[15px] mb-2">{s.title}</h3>
                  <p className="text-driftwood text-sm leading-relaxed max-w-[200px]">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Grille des 9 modèles — data-nosnippet : Google ne prend pas ces noms comme snippet */}
          <div className="bg-parchment border border-warmtan rounded-2xl p-5 sm:p-6 shadow-soft">
            <div className="mb-4">
              <p className="text-[11px] font-bold text-driftwood uppercase tracking-wider">9 modèles disponibles</p>
              <p className="text-xs text-driftwood/70 mt-0.5">Chaque modèle est adapté à un profil spécifique</p>
            </div>
            <div className="flex flex-wrap gap-2 mb-5" data-nosnippet>
              {TEMPLATES.map(t => (
                <span
                  key={t.name}
                  className="text-xs font-bold px-3 py-1.5 rounded-full border cursor-default"
                  style={{ background: t.accent + '13', color: t.accent, borderColor: t.accent + '35' }}
                >
                  {t.name}
                </span>
              ))}
            </div>
            <div className="flex justify-end border-t border-warmtan pt-4">
              <button
                onClick={() => onNavigate('form')}
                className="btn-primary text-sm px-5 py-2.5 rounded-xl gap-2"
              >
                Choisir mon modèle
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CONSEILS ════════════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 px-4 bg-cream border-t border-warmtan">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-16 items-center">

            {/* Texte */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-rust mb-2">Section conseils</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-walnut tracking-tight mb-4 leading-tight">
                Tu ne sais pas<br />quoi écrire ?
              </h2>
              <p className="text-driftwood font-medium mb-6 leading-relaxed">
                Notre guide est fait pour les personnes qui font leur premier CV.
                On t'explique tout : quoi mettre, comment le formuler, et ce qu'il ne faut pas faire.
              </p>
              <ul className="space-y-2.5 mb-8">
                {[
                  'Les sections indispensables à ne pas oublier',
                  "Les verbes d'action qui donnent du poids à ton CV",
                  'Les erreurs classiques des débutants à éviter',
                  'Des conseils adaptés à ton profil (lycéen, BTS, alternance…)',
                  'Une FAQ pour répondre à toutes tes questions',
                ].map(tip => (
                  <li key={tip} className="flex items-start gap-2.5 text-sm text-walnut font-medium">
                    <span
                      className="w-5 h-5 flex-shrink-0 mt-0.5 rounded-full flex items-center justify-center text-[10px] font-black text-white"
                      style={{ background: '#F47B36', boxShadow: '0 1px 0 #D9621C' }}
                    >
                      ✓
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onNavigate('tips')}
                className="btn-primary px-6 py-3 rounded-xl gap-2 text-sm"
              >
                💡 Lire les conseils
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Card visuelle du guide */}
            <div className="bg-parchment border border-warmtan rounded-2xl overflow-hidden shadow-card">
              <div className="bg-warmbeige border-b border-warmtan px-5 py-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-parchment border border-warmtan flex items-center justify-center text-xl">💡</div>
                <div>
                  <div className="font-extrabold text-walnut text-sm leading-none">Guide de conseils</div>
                  <div className="text-xs text-driftwood font-medium mt-0.5">Pour les débutants</div>
                </div>
              </div>
              <div className="divide-y divide-warmtan">
                {TIPS_SECTIONS.map(item => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 px-5 py-3.5 hover:bg-warmbeige/50 transition-colors duration-100 cursor-default group"
                  >
                    <span className="text-lg flex-shrink-0">{item.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-bold text-walnut leading-none">{item.label}</div>
                      <div className="text-[11px] text-driftwood mt-0.5 truncate">{item.desc}</div>
                    </div>
                    <svg className="w-3.5 h-3.5 text-warmtan group-hover:text-driftwood transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                ))}
              </div>
              <div className="px-5 py-4 bg-warmbeige border-t border-warmtan">
                <button
                  onClick={() => onNavigate('tips')}
                  className="w-full text-center text-sm font-bold text-rust hover:text-rust-dark transition-colors duration-150"
                >
                  Ouvrir le guide complet →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ PROFILS + AVANTAGES ══════════════════════════════════════ */}
      <section className="py-14 sm:py-20 px-4 bg-warmbeige border-t border-warmtan">
        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-2xl sm:text-3xl font-extrabold text-walnut tracking-tight mb-3">
            Fait pour toi, quel que soit ton profil
          </h2>
          <p className="text-driftwood font-medium max-w-xl mx-auto mb-10 leading-relaxed">
            Lycéen(ne), étudiant(e), en alternance ou en recherche d'un premier emploi —
            PremierCV a un modèle et des conseils adaptés à ta situation.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {PROFILES.map(p => (
              <div
                key={p.label}
                className="flex items-center gap-2 bg-parchment border border-warmtan rounded-2xl px-4 sm:px-5 py-2.5 sm:py-3 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all duration-150"
              >
                <span className="text-xl">{p.icon}</span>
                <span className="font-bold text-walnut text-sm">{p.label}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {[
              { icon: '⚡', title: 'Simple', desc: 'Formulaire clair, une section à la fois' },
              { icon: '🎯', title: 'Rapide', desc: 'Ton CV prêt en 15 minutes chrono' },
              { icon: '🆓', title: 'Gratuit', desc: 'Sans abonnement, sans inscription' },
            ].map(a => (
              <div key={a.title} className="bg-parchment border border-warmtan rounded-2xl p-4 shadow-soft flex items-start gap-3 text-left">
                <span className="text-2xl flex-shrink-0">{a.icon}</span>
                <div>
                  <div className="font-extrabold text-walnut text-sm leading-none mb-1">{a.title}</div>
                  <div className="text-xs text-driftwood leading-relaxed">{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CRÉER UN CV SELON TA SITUATION ══════════════════════════
          Liens internes vers les 10 pages SEO — maillage interne.
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 px-4 bg-cream border-t border-warmtan">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[10px] font-bold uppercase tracking-widest text-rust mb-2">Guides par profil</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-walnut tracking-tight mb-3">
              Créer un CV selon ta situation
            </h2>
            <p className="text-driftwood font-medium max-w-xl mx-auto leading-relaxed">
              Chaque situation mérite un CV adapté. Retrouve le guide fait pour toi —
              conseils, exemples de phrases et modèle à télécharger.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { slug: 'cv-lyceen',         icon: '🏫', label: 'CV Lycéen',          desc: 'Premier CV sans expérience pour un job d\'été ou un stage.' },
              { slug: 'cv-parcoursup',     icon: '🎓', label: 'CV Parcoursup',       desc: 'CV pour compléter ta candidature post-bac sur Parcoursup.' },
              { slug: 'cv-alternance',     icon: '🔄', label: 'CV Alternance',        desc: 'Trouver un contrat d\'apprentissage ou de professionnalisation.' },
              { slug: 'cv-bts',            icon: '📋', label: 'CV BTS',               desc: 'CV professionnalisant pour ta formation BTS et tes stages.' },
              { slug: 'cv-etudiant',       icon: '📚', label: 'CV Étudiant',          desc: 'Pour une licence, un master ou une recherche de stage.' },
              { slug: 'cv-sans-experience',icon: '🚀', label: 'CV Sans Expérience',   desc: 'Décrocher un emploi quand on démarre de zéro.' },
              { slug: 'cv-premier-emploi', icon: '💼', label: 'CV Premier Emploi',    desc: 'Entrer dans la vie active après l\'obtention du diplôme.' },
              { slug: 'cv-job-etudiant',   icon: '⏱️', label: 'CV Job Étudiant',      desc: 'Travailler à côté de ses études avec un contrat.' },
              { slug: 'cv-job-ete',        icon: '☀️', label: 'CV Job d\'Été',         desc: 'Emploi saisonnier pendant les vacances scolaires.' },
              { slug: 'cv-stage-3eme',     icon: '🔍', label: 'CV Stage de 3ème',     desc: 'Tout premier CV pour le stage d\'observation en 3ème.' },
            ].map(item => (
              <Link
                key={item.slug}
                to={`/${item.slug}`}
                className="group flex items-start gap-4 bg-parchment border border-warmtan rounded-2xl p-4 sm:p-5 shadow-soft hover:shadow-card-up hover:-translate-y-0.5 transition-all duration-200 no-underline"
              >
                <div className="w-10 h-10 bg-cream border border-warmtan rounded-xl flex items-center justify-center text-xl flex-shrink-0 shadow-soft">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <div className="font-extrabold text-walnut text-[14px] leading-snug group-hover:text-rust transition-colors mb-1">
                    {item.label}
                  </div>
                  <div className="text-[12px] text-driftwood leading-relaxed">
                    {item.desc}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/exemples-cv"
              className="inline-flex items-center gap-2 text-sm font-bold text-rust hover:text-rust-dark transition-colors no-underline"
            >
              Voir tous les exemples de CV
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ══ CALL TO ACTION FINAL ════════════════════════════════════
          Fond walnut (brun très foncé) — chaud, pas bleu, premium.
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 px-4 bg-walnut border-t border-walnut">
        <div className="max-w-2xl mx-auto text-center">

          <div className="text-5xl mb-5">🏆</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-parchment tracking-tight mb-4">
            Prêt(e) à créer ton CV ?
          </h2>
          <p className="text-parchment/60 font-medium mb-10 leading-relaxed max-w-lg mx-auto">
            15 minutes suffisent. Choisis ton modèle, remplis tes informations,
            et télécharge un CV qui donne envie de te rencontrer.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <BigCTA onClick={() => onNavigate('form')}>
              <svg className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Créer mon CV maintenant
            </BigCTA>
            <button
              onClick={() => onNavigate('faq')}
              className="text-parchment/50 hover:text-parchment/90 font-semibold text-sm flex items-center justify-center gap-2 transition-colors duration-150 py-2 px-2"
            >
              ❓ Lire la FAQ
            </button>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══════════════════════════════════════════════════ */}
      <Footer onNavigate={onNavigate} />
    </div>
  )
}
