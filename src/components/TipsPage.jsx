/* ─── TipsPage ──────────────────────────────────────────────────────────────
   Guide complet pour créer son premier CV.
   5 sections + FAQ + CTA. Design cohérent (beige / orange / Nunito).
───────────────────────────────────────────────────────────────────────── */
import { useState } from 'react'

/* ══ DONNÉES ═══════════════════════════════════════════════════════════════ */

const ANCHORS = [
  { id: 'commencer',  label: '🚀 Commencer'    },
  { id: 'rubriques',  label: '📋 Rubriques'    },
  { id: 'rediger',    label: '✍️ Rédiger'      },
  { id: 'miseenpage', label: '🎨 Mise en page' },
  { id: 'profils',    label: '👥 Profils'       },
  { id: 'faq',        label: '❓ FAQ'           },
]

const VERBES = [
  'Géré','Coordonné','Organisé','Planifié',
  'Réalisé','Développé','Créé','Conçu',
  'Analysé','Évalué','Recherché','Rédigé',
  'Participé','Contribué','Collaboré','Soutenu',
  'Animé','Présenté','Communiqué','Formé',
  'Amélioré','Optimisé','Renforcé','Assuré',
  'Assisté','Accompagné','Aidé','Encadré',
]

const RUBRIQUES = [
  {
    emoji: '👤', title: 'Identité & Contact',
    points: [
      'Prénom, nom, téléphone, e-mail et ville — c\'est tout.',
      'Adresse e-mail professionnelle (prénom.nom@…), pas un pseudo.',
      'LinkedIn ou portfolio si à jour et pertinent.',
    ],
    avoid: 'Adresse exacte, date de naissance, numéro de sécu — inutiles et risqués.',
  },
  {
    emoji: '💭', title: 'Profil / Accroche',
    points: [
      '2 à 3 phrases maximum qui résument qui tu es et ce que tu cherches.',
      'Ton principal atout + le type de poste ou de formation visé.',
      'Adapte-la à chaque offre — c\'est la section la plus personnalisable.',
    ],
    avoid: '"Je suis motivé(e) et dynamique" — tout le monde l\'écrit, personne ne le lit.',
  },
  {
    emoji: '🎓', title: 'Formation',
    points: [
      'Ordre chronologique inverse : la plus récente d\'abord.',
      'Nom du diplôme, établissement, année — et mention si bonne.',
      'Formation en cours ? Indique "en cours" ou la date prévue d\'obtention.',
    ],
    avoid: 'Remonter jusqu\'à l\'école primaire — arrête-toi au collège au maximum.',
  },
  {
    emoji: '💼', title: 'Expériences & Stages',
    points: [
      'Même courtes, même bénévoles, même pour la famille — tout compte.',
      'Pour chaque poste : intitulé, structure, dates, 2 à 3 missions concrètes.',
      'Utilise des verbes d\'action : "Géré", "Réalisé", "Animé"…',
    ],
    avoid: 'Laisser la rubrique vide — mets au moins le stage de 3ème ou un job d\'été.',
  },
  {
    emoji: '⚡', title: 'Compétences',
    points: [
      'Sépare compétences techniques (logiciels, outils) et transversales (travail en équipe…).',
      'Sois honnête sur ton niveau — tu seras peut-être testé(e) en entretien.',
      '6 à 10 compétences maximum pour rester lisible.',
    ],
    avoid: 'Mettre "Word" si tu sais juste ouvrir un document, ou "Python" après un tutoriel d\'une heure.',
  },
  {
    emoji: '🌍', title: 'Langues',
    points: [
      'Utilise des niveaux reconnus : Notions / Intermédiaire / Avancé / Courant / Bilingue.',
      'Ou le référentiel CECRL : A1, A2, B1, B2, C1, C2.',
      'TOEIC, TOEFL, DELF, DALF ? Ajoute le score si bon.',
    ],
    avoid: '"Anglais : scolaire" sans précision — préfère "Anglais : niveau B1 (scolaire)".',
  },
  {
    emoji: '🎯', title: 'Centres d\'intérêt',
    points: [
      'Uniquement si c\'est original ou pertinent pour le poste.',
      'Sport collectif → esprit d\'équipe. Blog → communication. Code perso → curiosité tech.',
      'Une ou deux passions bien choisies valent mieux qu\'une liste de dix.',
    ],
    avoid: '"Cinéma, musique, voyages" — trop générique pour faire la différence.',
  },
]

const PROFILES = [
  {
    emoji: '🏫', name: 'Lycéen(ne)', badge: 'Parcoursup · Stage',
    tips: [
      'Filière et spécialités bien visibles (SVT, Maths, SES…).',
      'Stage de 3ème : mentionne ce que tu as observé ou appris, même brièvement.',
      'Activités parascolaires : délégué(e), sport, musique, bénévolat — ça compte.',
      'Titre : « Lycéen(ne) en Terminale – En recherche de stage ».',
    ],
  },
  {
    emoji: '🎓', name: 'Étudiant(e)', badge: 'Jobs · Associations',
    tips: [
      'Ta formation en cours est une expérience à part entière.',
      'Jobs d\'été, livraison, baby-sitting : détaille les compétences acquises.',
      'Projets académiques, mémoires, travaux de groupe → rubrique "Projets".',
      'Association étudiante, délégué(e) : montre ton engagement.',
    ],
  },
  {
    emoji: '📐', name: 'BTS', badge: 'Stages · Technique',
    tips: [
      'Précise l\'option : « BTS SIO option SLAM » vaut mieux que « BTS Informatique ».',
      'Tes stages sont le cœur du CV — liste les missions concrètes réalisées.',
      'Compétences techniques de ta filière : logiciels, protocoles, outils spécifiques.',
      'Certifications : TOEIC, PIX, HACCP… valorisent immédiatement le profil.',
    ],
  },
  {
    emoji: '📊', name: 'STMG', badge: 'Commerce · Gestion',
    tips: [
      'Management, gestion, droit, économie : des atouts que peu d\'autres lycéens ont.',
      'Pack Office, logiciels de gestion ou de comptabilité : liste-les concrètement.',
      'Projets mercatique ou de communication : mentionne les résultats obtenus.',
      'Expériences de vente, de caisse ou de service client renforcent le profil.',
    ],
  },
  {
    emoji: '🔄', name: 'Alternance', badge: 'Rythme école / entreprise',
    tips: [
      'Précise le rythme dès le titre : « 3 semaines entreprise / 1 semaine école ».',
      'Montre que tu apportes quelque chose à l\'entreprise, pas juste que tu veux apprendre.',
      'Mets en avant adaptabilité, rigueur, autonomie : ce sont les mots-clés des RH.',
      'Une expérience de stage ou d\'alternance précédente est un énorme avantage.',
    ],
  },
  {
    emoji: '🔬', name: 'Stage', badge: 'Convention · Court terme',
    tips: [
      'Montre ce que tu apportes à l\'entreprise — pas juste ce que tu veux y apprendre.',
      'Précise la durée et la période : « Stage de 6 semaines, avril–mai 2025 ».',
      'Compétences déjà acquises en formation qui seront directement utiles au poste.',
      'Un profil sérieux et disponible vaut souvent plus qu\'un profil très expérimenté.',
    ],
  },
  {
    emoji: '💼', name: 'Premier emploi', badge: 'Jeune diplômé(e)',
    tips: [
      'Traite ton mémoire, ta thèse ou tes projets de fin d\'études comme de vraies expériences.',
      'Liste toutes les activités significatives depuis le lycée — rien n\'est anodin.',
      'Rigueur, adaptabilité, esprit d\'équipe : les soft skills compensent le manque d\'ancienneté.',
      'Personnalise le CV pour chaque offre en reprenant les mots de l\'annonce.',
    ],
  },
]

const FAQ_ITEMS = [
  {
    q: "Mon CV est très court — c'est un problème ?",
    a: "Non, pas du tout. Pour un premier CV, une page est largement suffisante, voire recommandée. Les recruteurs ne passent en moyenne que 30 secondes sur un CV. Un CV court, bien structuré et ciblé fait souvent meilleure impression qu'un CV de deux pages rempli de rembourrage. Ne cherche pas à faire du volume : chaque ligne doit avoir sa raison d'être.",
  },
  {
    q: "Dois-je mettre une photo sur mon CV ?",
    a: "En France, la photo est légale mais non obligatoire. Si tu en mets une, choisis une photo récente et professionnelle : fond neutre, sourire naturel, tenue correcte — pas un selfie de soirée. Si tu préfères ne pas en mettre, c'est parfaitement acceptable, et beaucoup de recruteurs préfèrent même l'absence de photo pour éviter tout biais involontaire.",
  },
  {
    q: "Puis-je mentionner mes loisirs et centres d'intérêt ?",
    a: "Oui, si c'est original ou en lien avec le poste. Évite les généralités (\"cinéma, musique, voyages\" — tout le monde écrit ça). Préfère des passions qui te distinguent : le sport collectif illustre l'esprit d'équipe, un blog ou une chaîne montre la communication, une passion pour la programmation renforce un profil tech. Une ou deux passions bien choisies valent mieux qu'une liste de dix.",
  },
  {
    q: "Faut-il rédiger une lettre de motivation en plus ?",
    a: "Quand elle est demandée, la lettre est très importante pour les débutants : elle te permet d'expliquer ta motivation et de compenser un manque d'expérience. Personnalise-la à chaque candidature (nom de l'entreprise, poste visé, pourquoi eux). Une lettre générique copier-coller est souvent pire que pas de lettre du tout.",
  },
  {
    q: "Que faire si j'ai des trous dans mon parcours ?",
    a: "Ne mens jamais. Les trous courts (1 à 3 mois) peuvent être ignorés sans problème. Pour les trous plus longs, mentionne ce que tu as fait pendant cette période : formation, voyage, aide familiale, recherche d'emploi. Sois prêt(e) à en parler honnêtement en entretien. La plupart des recruteurs comprennent, surtout pour un premier CV.",
  },
  {
    q: "Quel format utiliser pour envoyer mon CV ?",
    a: "Toujours en PDF. Le PDF préserve ta mise en page sur tous les appareils et tous les logiciels de recrutement. Évite le Word (.docx) qui peut s'afficher différemment d'un ordinateur à l'autre. Nomme ton fichier clairement : CV-Prenom-Nom.pdf (ex : CV-Marie-Dupont.pdf). N'envoie jamais un CV en image (JPEG, PNG).",
  },
]

/* ══ COMPOSANT PRINCIPAL ════════════════════════════════════════════════════ */

export default function TipsPage({ onBack }) {
  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-cream flex flex-col font-nunito">

      {/* ── Header ───────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-parchment border-b border-warmtan shadow-soft">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4">
          <button onClick={onBack} className="btn-secondary text-sm px-4 py-2 rounded-xl gap-2 flex-shrink-0">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="hidden sm:inline">Retour</span>
          </button>
          <div className="flex items-center gap-2.5 min-w-0">
            <img src="/ant.svg" alt="" className="w-8 h-8 flex-shrink-0" />
            <h1 className="text-[15px] font-extrabold text-walnut leading-none tracking-tight truncate">
              Conseils pour ton premier CV
            </h1>
          </div>
          <div className="ml-auto flex-shrink-0">
            <button onClick={onBack} className="btn-primary text-xs px-4 py-2 rounded-xl gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              <span className="hidden sm:inline">Créer mon CV</span>
              <span className="sm:hidden">CV</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Nav d'ancres ─────────────────────────────────────────── */}
      <nav className="sticky top-[57px] z-40 bg-parchment/95 backdrop-blur-sm border-b border-warmtan px-4 sm:px-6 py-2 overflow-x-auto">
        <div className="flex gap-1.5 min-w-max max-w-4xl mx-auto">
          {ANCHORS.map(a => (
            <button
              key={a.id}
              onClick={() => scrollTo(a.id)}
              className="flex-shrink-0 px-3 py-1.5 text-xs font-bold text-driftwood hover:text-rust hover:bg-rust-light rounded-full transition-all duration-150 whitespace-nowrap"
            >
              {a.label}
            </button>
          ))}
        </div>
      </nav>

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <div className="bg-warmbeige border-b border-warmtan py-10 sm:py-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
          <img src="/ant.svg" alt="" className="w-20 h-20 flex-shrink-0 animate-float" />
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-walnut tracking-tight">
              Tout ce qu'il faut savoir pour créer<br className="hidden sm:block" /> un CV qui donne envie de te rencontrer
            </h2>
            <p className="text-driftwood font-semibold mt-3 leading-relaxed max-w-xl">
              Pas besoin d'expérience pour avoir un bon CV. Avec les bonnes méthodes,
              même un tout premier CV peut faire une excellente impression.
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              {['Pour les lycéens', 'Pour les étudiants', 'Pour les alternants', 'Pour les jeunes diplômés'].map(t => (
                <span key={t} className="text-xs font-bold text-espresso bg-parchment border border-warmtan px-3 py-1 rounded-full">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══ CONTENU ════════════════════════════════════════════════ */}
      <main className="flex-1">

        {/* ── Section 1 : Commencer ──────────────────────────────── */}
        <SectionBlock id="commencer" emoji="🚀" title="Commencer son premier CV"
          subtitle="Par où commencer quand on n'a (presque) rien à mettre ?">

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <TipCard emoji="📌" title="Ce qu'il faut mettre en priorité">
              <ol className="space-y-2 list-none">
                {[
                  '① Tes coordonnées complètes (nom, téléphone, e-mail)',
                  '② Ton titre de CV clair et ciblé',
                  '③ Ta formation (même en cours)',
                  '④ Tes expériences (même courtes, même bénévoles)',
                  '⑤ Tes compétences et savoir-faire',
                  '⑥ Une accroche si tu as peu d\'expérience',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-rust font-extrabold flex-shrink-0">{item.charAt(0)}</span>
                    <span>{item.slice(1)}</span>
                  </li>
                ))}
              </ol>
            </TipCard>

            <TipCard emoji="💡" title="Comment se présenter sans expérience">
              <ul className="space-y-2">
                {[
                  'Tes cours, projets scolaires et travaux pratiques comptent — mets-les en avant.',
                  'Le bénévolat, les associations, le sport en club : tout prouve ton sérieux.',
                  'Un job de week-end ou une baby-sitting régulière montrent ta fiabilité.',
                  'Les "petits boulots" ont des compétences réelles : ponctualité, service client, gestion.',
                ].map((t, i) => <BulletItem key={i}>{t}</BulletItem>)}
              </ul>
            </TipCard>
          </div>

          <TipCard emoji="🏷️" title="Comment choisir un bon titre de CV">
            <p className="mb-3">Le titre est la première chose que lit un recruteur. Il doit être précis, honnête et adapté au poste ou à la formation visée.</p>
            <div className="grid sm:grid-cols-2 gap-3 mt-3">
              {[
                { bad: '❌ "Étudiant motivé"', good: '✅ "Étudiant en L2 Droit – Recherche stage en cabinet"' },
                { bad: '❌ "Lycéen"', good: '✅ "Lycéen Terminale STI2D – Recherche stage technicien"' },
                { bad: '❌ "En recherche d\'emploi"', good: '✅ "Jeune diplômé BTS SIO – Développeur web junior"' },
                { bad: '❌ "Alternance"', good: '✅ "Étudiant en Bachelor Marketing – Alternance rythme 3/1"' },
              ].map((ex, i) => (
                <div key={i} className="bg-warmbeige rounded-xl p-3 text-xs space-y-1.5">
                  <p className="text-driftwood font-semibold">{ex.bad}</p>
                  <p className="text-walnut font-bold">{ex.good}</p>
                </div>
              ))}
            </div>
          </TipCard>
        </SectionBlock>

        {/* ── Section 2 : Rubriques ──────────────────────────────── */}
        <SectionBlock id="rubriques" emoji="📋" title="Les rubriques de A à Z"
          subtitle="Ce qu'il faut mettre dans chaque section — et ce qu'il faut éviter."
          alt>
          <div className="grid sm:grid-cols-2 gap-4">
            {RUBRIQUES.map((r, i) => (
              <div key={i} className="bg-parchment border border-warmtan rounded-2xl shadow-soft overflow-hidden">
                <div className="px-5 py-4 border-b border-warmtan flex items-center gap-3">
                  <span className="text-2xl">{r.emoji}</span>
                  <h3 className="font-extrabold text-walnut text-[15px]">{r.title}</h3>
                </div>
                <div className="px-5 py-4 space-y-2">
                  {r.points.map((p, j) => <BulletItem key={j}>{p}</BulletItem>)}
                  <div className="mt-3 bg-warmbeige rounded-xl px-3 py-2.5 flex gap-2">
                    <span className="text-sm flex-shrink-0">⚠️</span>
                    <p className="text-xs font-bold text-driftwood leading-snug">{r.avoid}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionBlock>

        {/* ── Section 3 : Rédiger ────────────────────────────────── */}
        <SectionBlock id="rediger" emoji="✍️" title="Bien rédiger son CV"
          subtitle="La forme compte autant que le fond. Voici comment écrire de façon claire et percutante.">

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <TipCard emoji="📝" title="Phrases courtes et directes">
              <ul className="space-y-2">
                {[
                  'Structure : verbe d\'action + mission + résultat (si possible).',
                  'Maximum 2 lignes par point — sinon, coupe ou sépare.',
                  'Pas de phrases complètes dans les listes : "Gestion du stock" plutôt que "J\'ai géré le stock de l\'entreprise".',
                  'Supprime les mots superflus : "très", "vraiment", "en charge de".',
                ].map((t, i) => <BulletItem key={i}>{t}</BulletItem>)}
              </ul>
            </TipCard>

            <TipCard emoji="🚫" title="Ce qu'il ne faut jamais écrire">
              <ul className="space-y-2">
                {[
                  '"Je suis quelqu\'un de…" — commence toujours par un verbe ou un nom.',
                  '"Dynamique, motivé(e), sérieux(se)" sans preuve — ça n\'a aucun impact.',
                  'Des informations fausses ou exagérées — tu seras vérifié(e) en entretien.',
                  '"Disponible immédiatement" si ce n\'est pas vrai.',
                ].map((t, i) => <BulletItem key={i}>{t}</BulletItem>)}
              </ul>
            </TipCard>
          </div>

          {/* Verbes d'action */}
          <TipCard emoji="⚡" title="Verbes d'action à utiliser">
            <p className="mb-4 text-driftwood">Commence chaque expérience par un de ces verbes — ils donnent de l'impact et du dynamisme à tes missions :</p>
            <div className="flex flex-wrap gap-2">
              {VERBES.map(v => (
                <span key={v} className="bg-rust-light text-espresso font-extrabold text-xs px-3 py-1.5 rounded-full border border-rust/20">
                  {v}
                </span>
              ))}
            </div>
          </TipCard>

          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            <Callout type="tip">
              <strong>Zéro faute :</strong> utilise le correcteur de ton traitement de texte, relis à voix haute et fais relire par quelqu'un. Une seule faute peut suffire à écarter un candidat.
            </Callout>
            <Callout type="warn">
              <strong>Adapte à chaque offre :</strong> relis l'annonce et reprends ses mots-clés dans ton CV. Les recruteurs (et leurs logiciels) cherchent exactement ces termes.
            </Callout>
          </div>
        </SectionBlock>

        {/* ── Section 4 : Mise en page ───────────────────────────── */}
        <SectionBlock id="miseenpage" emoji="🎨" title="Soigner la mise en page"
          subtitle="Un CV bien présenté est lu jusqu'au bout. Un CV brouillon est fermé en 5 secondes."
          alt>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <TipCard emoji="📄" title="Longueur">
              <ul className="space-y-2">
                {[
                  '1 page pour les débutants — c\'est la règle absolue.',
                  '2 pages acceptables uniquement avec 5+ ans d\'expérience.',
                  'Préfère un CV d\'une page bien rempli à une page et demie clairsemée.',
                  'Si ça ne tient pas, supprime plutôt qu\'on agrandisse le contenu.',
                ].map((t, i) => <BulletItem key={i}>{t}</BulletItem>)}
              </ul>
            </TipCard>

            <TipCard emoji="👁️" title="Lisibilité">
              <ul className="space-y-2">
                {[
                  'Marges d\'au moins 1,5 cm tout autour.',
                  'Taille de police : 11 pt minimum pour le corps du texte.',
                  'Hiérarchie claire : titres de section bien distincts du texte.',
                  'Espacement entre les sections pour que l\'œil se repère vite.',
                ].map((t, i) => <BulletItem key={i}>{t}</BulletItem>)}
              </ul>
            </TipCard>

            <TipCard emoji="🖋️" title="Police de caractères">
              <ul className="space-y-2">
                {[
                  'Choisis une police lisible : Arial, Calibri, Georgia, Garamond, Lato.',
                  'Pas de polices décoratives, manuscrites ou fantaisistes.',
                  'Une seule police, max deux graisses (normal + gras).',
                  'Le recruteur lit vite — la police ne doit pas le ralentir.',
                ].map((t, i) => <BulletItem key={i}>{t}</BulletItem>)}
              </ul>
            </TipCard>

            <TipCard emoji="🎨" title="Couleurs">
              <ul className="space-y-2">
                {[
                  'Maximum 2 couleurs : une neutre (gris, noir) + une d\'accent.',
                  'Couleurs trop vives ou trop nombreuses = impression désordonnée.',
                  'Contraste suffisant : le texte doit toujours être lisible.',
                  'Les modèles sobres passent mieux dans tous les secteurs.',
                ].map((t, i) => <BulletItem key={i}>{t}</BulletItem>)}
              </ul>
            </TipCard>
          </div>

          <div className="bg-parchment border-2 border-warmtan rounded-2xl p-5 shadow-soft">
            <h3 className="font-extrabold text-walnut text-base mb-3">⛔ Ce qu'il faut absolument éviter</h3>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
              {[
                'Les tableaux complexes (mal lus par les logiciels de recrutement)',
                'Les photos de fond ou images décoratives',
                'Plus de 3 couleurs différentes',
                'Le texte en colonnes trop étroites',
                'Les abréviations non expliquées',
                'Les fautes d\'orthographe (bien sûr !)',
                'La taille de police inférieure à 10 pt',
                'Les informations personnelles inutiles (âge, adresse exacte…)',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-sm font-semibold text-walnut">
                  <span className="text-terraclay font-black flex-shrink-0">✕</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </SectionBlock>

        {/* ── Section 5 : Profils ────────────────────────────────── */}
        <SectionBlock id="profils" emoji="👥" title="Conseils par profil"
          subtitle="Chaque situation est différente. Voici les conseils spécifiques à ta situation.">
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {PROFILES.map((p, i) => (
              <div key={i} className="bg-parchment border border-warmtan rounded-2xl shadow-soft overflow-hidden">
                <div className="px-5 py-4 bg-warmbeige border-b border-warmtan flex items-center gap-3">
                  <div className="w-10 h-10 bg-parchment border border-warmtan rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {p.emoji}
                  </div>
                  <div>
                    <p className="font-extrabold text-walnut text-[15px] leading-tight">{p.name}</p>
                    <p className="text-xs text-driftwood font-semibold mt-0.5">{p.badge}</p>
                  </div>
                </div>
                <ul className="px-5 py-4 space-y-2.5">
                  {p.tips.map((tip, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm font-semibold text-walnut leading-snug">
                      <span className="text-rust font-black text-base leading-none flex-shrink-0 mt-0.5">→</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SectionBlock>

        {/* ── FAQ ─────────────────────────────────────────────────── */}
        <SectionBlock id="faq" emoji="❓" title="Questions fréquentes"
          subtitle="Les doutes les plus courants chez les débutants — réponses honnêtes."
          alt>
          <FAQAccordion items={FAQ_ITEMS} />
        </SectionBlock>

        {/* ── CTA final ──────────────────────────────────────────── */}
        <section className="bg-warmbeige border-t border-warmtan py-16 px-4 sm:px-6">
          <div className="max-w-lg mx-auto text-center">
            <img src="/ant.svg" alt="" className="w-20 h-20 mx-auto mb-6 animate-float" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-walnut tracking-tight mb-3">
              Prêt(e) à créer ton CV ?
            </h2>
            <p className="text-driftwood font-semibold leading-relaxed mb-8">
              Tous ces conseils en tête, il ne reste plus qu'à se lancer.<br />
              L'outil est gratuit, sans inscription, et ton CV est prêt en quelques minutes.
            </p>
            <button onClick={onBack} className="btn-primary text-base px-10 py-4 rounded-2xl gap-3">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              Créer mon CV maintenant
            </button>
          </div>
        </section>

      </main>
    </div>
  )
}

/* ══ BLOCS PARTAGÉS ════════════════════════════════════════════════════════ */

function SectionBlock({ id, emoji, title, subtitle, children, alt }) {
  return (
    <section
      id={id}
      style={{ scrollMarginTop: '110px' }}
      className={`py-10 sm:py-14 border-b border-warmtan last:border-0 ${alt ? 'bg-warmbeige/40' : 'bg-cream'}`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-start gap-4 mb-8">
          <span className="text-4xl flex-shrink-0">{emoji}</span>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-walnut tracking-tight">{title}</h2>
            {subtitle && <p className="text-driftwood font-semibold mt-1.5 leading-snug">{subtitle}</p>}
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}

function TipCard({ emoji, title, children }) {
  return (
    <div className="bg-parchment border border-warmtan rounded-2xl shadow-soft p-5">
      <div className="flex items-start gap-3 mb-3.5">
        <span className="text-2xl flex-shrink-0">{emoji}</span>
        <h3 className="font-extrabold text-walnut text-[15px] leading-tight">{title}</h3>
      </div>
      <div className="text-sm text-walnut font-semibold leading-relaxed">{children}</div>
    </div>
  )
}

function BulletItem({ children }) {
  return (
    <li className="flex items-start gap-2 text-sm text-walnut font-semibold leading-snug list-none">
      <span className="text-rust font-black text-base leading-none flex-shrink-0 mt-0.5">•</span>
      <span>{children}</span>
    </li>
  )
}

function Callout({ type, children }) {
  const s = type === 'tip'
    ? { bg: 'bg-rust-light',  border: 'border-rust',    icon: '💡' }
    : { bg: 'bg-warmbeige',   border: 'border-caramel',  icon: '⚠️' }
  return (
    <div className={`${s.bg} border-l-4 ${s.border} rounded-r-2xl px-4 py-3.5 flex gap-3`}>
      <span className="text-lg flex-shrink-0 mt-0.5">{s.icon}</span>
      <p className="text-sm font-bold text-walnut leading-relaxed">{children}</p>
    </div>
  )
}

function FAQAccordion({ items }) {
  const [open, setOpen] = useState(null)
  const toggle = i => setOpen(open === i ? null : i)

  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="bg-parchment border border-warmtan rounded-2xl overflow-hidden shadow-soft">
          <button
            onClick={() => toggle(i)}
            className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-warmbeige transition-colors duration-150 gap-4"
          >
            <span className="font-extrabold text-walnut text-sm leading-snug">{item.q}</span>
            <svg
              className={`w-5 h-5 text-driftwood flex-shrink-0 transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {open === i && (
            <div className="px-5 pb-5 pt-2 text-sm text-walnut font-semibold leading-relaxed border-t border-warmtan bg-warmbeige/40 animate-fade-up">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
