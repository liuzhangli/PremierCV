/* ─── Données des pages SEO ────────────────────────────────────────────────────
   Une entrée par page. Chaque champ est utilisé par SEOPage.jsx.
   Contenu rédigé en français, ton simple et rassurant, ciblé lycéens/étudiants.
─────────────────────────────────────────────────────────────────────────── */

export const SEO_PAGES = [
  /* ── CV Lycéen ─────────────────────────────────────────────── */
  {
    slug:        'cv-lyceen',
    template:    'lyceePro',
    title:       'CV Lycéen gratuit – Créer son premier CV sans expérience | PremierCV',
    description: 'Crée ton CV de lycéen en quelques minutes. Modèle gratuit adapté à ton niveau, sans expérience professionnelle. Télécharge en PDF, sans inscription.',
    h1:          'CV Lycéen — Créer son premier CV sans expérience',
    badge:       'Lycéen • 15-18 ans',
    intro: [
      'Tu es au lycée et tu dois créer ton premier CV pour un job d\'été, un stage ou une candidature Parcoursup ? Pas de panique. Tout le monde part de zéro, et c\'est tout à fait normal de ne pas avoir d\'expérience professionnelle à 16 ou 17 ans.',
      'PremierCV te propose un modèle de CV lycéen gratuit, simple à remplir et prêt à télécharger en PDF. Pas de compte à créer, pas d\'abonnement. Tu remplis, tu télécharges.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV lycéen ?',
      intro: 'Un CV lycéen n\'a pas besoin d\'être long. L\'essentiel tient en une page bien organisée. Voici ce que tu peux inclure :',
      items: [
        { label: 'Tes informations personnelles', desc: 'Prénom, nom, email, téléphone, ville. Pas besoin d\'adresse complète.' },
        { label: 'Ta formation', desc: 'Lycée actuel, classe (Terminale, Première, Seconde), spécialités ou filière (Générale, Pro, Technologique).' },
        { label: 'Tes expériences', desc: 'Baby-sitting, vente en marché, aide dans la boutique familiale, bénévolat, mission humanitaire — tout compte.' },
        { label: 'Tes compétences', desc: 'Langues, logiciels (Excel, Canva, WordPress…), permis, BAFA, PSC1…' },
        { label: 'Tes centres d\'intérêt', desc: 'Sport, musique, lecture, jeux de stratégie… Ils en disent plus sur toi qu\'on ne le croit.' },
      ],
    },
    hookExample: {
      title: 'Exemple de phrase d\'accroche pour un CV lycéen',
      examples: [
        'Lycéen de Terminale Générale passionné par le commerce et la relation client, je recherche un job d\'été pour acquérir mes premières expériences professionnelles.',
        'Élève sérieux et motivé en Première Pro Vente, disponible immédiatement pour un stage de découverte dans le secteur du commerce.',
        'Lycéen polyvalent, curieux et ponctuel, je souhaite mettre mon dynamisme au service d\'une équipe pendant les vacances scolaires.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser sur un CV lycéen',
      items: [
        'Sens du relationnel et de la communication',
        'Ponctualité et fiabilité',
        'Maîtrise des outils informatiques courants (Pack Office, email)',
        'Langues étrangères (anglais, espagnol…)',
        'Capacité d\'adaptation et apprentissage rapide',
        'Travail en équipe ou autonomie selon le poste',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV lycéen',
      items: [
        { label: 'Écrire "Pas d\'expérience"', desc: 'Ne laisse pas cette case vide et n\'écris pas que tu n\'as rien à mettre. Parle de tes activités, stages scolaires, petits boulots informels.' },
        { label: 'Un email peu sérieux', desc: 'Évite "kikoolol2007@gmail.com". Crée une adresse au format prenom.nom si nécessaire.' },
        { label: 'Mentir sur tes compétences', desc: 'Si tu dis que tu parles anglais couramment, on va te le vérifier. Indique honnêtement ton niveau.' },
        { label: 'Une photo de mauvaise qualité', desc: 'Pas de selfie en soirée. Une photo sobre et souriante, ou pas de photo du tout.' },
        { label: 'Un CV trop long', desc: 'Une demi-page à une page, c\'est parfait pour un lycéen. N\'essaie pas de remplir à tout prix.' },
      ],
    },
    faq: [
      { q: 'Puis-je faire un CV sans aucune expérience ?', a: 'Oui, absolument. À ton niveau, tout le monde comprend que tu débutes. Mets en avant ta formation, tes activités, ton sérieux et ta motivation. Ce qui compte, c\'est de montrer qui tu es.' },
      { q: 'Faut-il mettre une photo sur son CV de lycéen ?', a: 'Ce n\'est pas obligatoire en France. Si tu en mets une, elle doit être sobre et professionnelle. Si tu ne sais pas trop, laisse tomber — ça ne change rien à la valeur de ton CV.' },
      { q: 'Combien de pages doit faire un CV de lycéen ?', a: 'Une page, maximum. À ton niveau, personne ne s\'attend à lire plus. L\'essentiel bien présenté vaut mieux qu\'une page et demie remplie de texte inutile.' },
      { q: 'Quel modèle choisir pour un CV lycéen ?', a: 'PremierCV propose le modèle "Lycée Pro" spécialement conçu pour les lycéens. Il est clair, lisible et adapté à ton profil. Tu peux aussi opter pour "Minimaliste" si tu préfères quelque chose de très sobre.' },
      { q: 'Est-ce que je dois adapter mon CV à chaque candidature ?', a: 'Oui, idéalement. Pas de refaire tout, mais ajuste ta phrase d\'accroche et tes compétences en fonction du poste ou du secteur. Ça fait toujours bonne impression.' },
    ],
    related: ['cv-parcoursup', 'cv-job-ete', 'cv-stage-3eme', 'cv-sans-experience'],
  },

  /* ── CV Parcoursup ──────────────────────────────────────────── */
  {
    slug:        'cv-parcoursup',
    template:    'parcoursup',
    title:       'CV Parcoursup gratuit – Modèle et conseils pour réussir | PremierCV',
    description: 'Crée ton CV Parcoursup en quelques minutes. Modèle gratuit, conseils pour rédiger tes rubriques, téléchargement PDF immédiat. Sans inscription.',
    h1:          'CV Parcoursup — Créer un CV qui accompagne ta candidature',
    badge:       'Terminale • Candidature post-bac',
    intro: [
      'Parcoursup, c\'est stressant. Et le CV joint à ta candidature peut faire la différence face à des milliers d\'autres dossiers. La bonne nouvelle ? Il n\'a pas besoin d\'être parfait — il doit juste être honnête, clair et organisé.',
      'Sur PremierCV, tu peux créer ton CV Parcoursup gratuitement en quelques minutes. Notre modèle est conçu pour valoriser ton profil de lycéen même si tu n\'as aucune expérience professionnelle.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV Parcoursup ?',
      intro: 'Le CV Parcoursup accompagne ta lettre de motivation dans les formations sélectives. Il doit refléter ta motivation et ton profil. Voici les sections clés :',
      items: [
        { label: 'Tes résultats scolaires', desc: 'Filière, spécialités, mention attendue, matières fortes. Pas besoin de mettre des notes directement — le jury les verra dans ton relevé.' },
        { label: 'Tes expériences', desc: 'Stages, petits boulots, bénévolat, engagement associatif, missions humanitaires, jobs d\'été. Tout ce qui montre que tu es actif.' },
        { label: 'Tes activités et centres d\'intérêt', desc: 'Sport (compétition, club, arbitrage), arts, musique, théâtre, lecture, coding… L\'humain derrière le dossier.' },
        { label: 'Tes compétences', desc: 'Langues (avec niveau honnête), outils numériques, permis, certifications, BAFA, brevet de secourisme…' },
        { label: 'Ton projet d\'orientation', desc: 'En quelques mots, pourquoi cette formation ? Ça peut aussi figurer dans ta phrase d\'accroche.' },
      ],
    },
    hookExample: {
      title: 'Exemple de phrase d\'accroche pour un CV Parcoursup',
      examples: [
        'Élève de Terminale Générale avec spécialités Maths et SES, passionnée par l\'économie et les sciences sociales, je souhaite intégrer une licence d\'économie pour me préparer à un master en finance internationale.',
        'Lycéen curieux et impliqué, engagé dans le club de débat de mon lycée et passionné par les nouvelles technologies, je candidate en BUT Informatique pour donner suite à ma passion pour la programmation.',
        'Élève sérieuse et organisée en Terminale Technologique STI2D, je souhaite poursuivre en BTS Systèmes Numériques pour mettre en pratique mes compétences en électronique et automatisme.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser sur un CV Parcoursup',
      items: [
        'Langues étrangères (niveau CECRL)',
        'Compétences numériques (suite Office, outils collaboratifs)',
        'Engagement associatif ou bénévole',
        'Leadership ou animation (chef de projet scolaire, délégué de classe)',
        'Créativité (arts, musique, design)',
        'Rigueur, organisation, autonomie',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV Parcoursup',
      items: [
        { label: 'Copier-coller un CV générique', desc: 'Les jurys voient des centaines de dossiers. Un CV personnalisé à ta formation cible est toujours plus convaincant.' },
        { label: 'Négliger les activités extrascolaires', desc: 'Elles montrent ta personnalité et ton engagement. Un lycéen qui joue au foot en club ou anime un podcast a quelque chose à dire.' },
        { label: 'Écrire trop long', desc: 'Une page suffit. Les commissions de Parcoursup n\'ont pas le temps de lire des romans.' },
        { label: 'Oublier de relire', desc: 'Les fautes d\'orthographe peuvent nuire à une candidature. Relis à voix haute, fais relire par un adulte.' },
        { label: 'Envoyer le même CV partout', desc: 'Adapte au moins ta phrase d\'accroche à chaque type de formation (licence, BTS, BUT, prépa…).' },
      ],
    },
    faq: [
      { q: 'Le CV est-il obligatoire sur Parcoursup ?', a: 'Non, il n\'est pas toujours obligatoire. Mais pour les formations sélectives (BTS, BUT, licences avec prérequis, prépas, écoles…), il est fortement recommandé voire exigé. Vérifie les attendus de chaque formation.' },
      { q: 'Quelle longueur pour un CV Parcoursup ?', a: 'Maximum une page. Les commissions d\'examen ont beaucoup de dossiers à traiter. Un CV clair, aéré et synthétique sera toujours mieux reçu qu\'un document surchargé.' },
      { q: 'Dois-je mettre mes notes dans mon CV Parcoursup ?', a: 'Pas forcément. Tes bulletins et relevés de notes sont transmis séparément par Parcoursup. Dans ton CV, concentre-toi sur tes compétences, activités et motivations.' },
      { q: 'Puis-je utiliser un modèle de CV standard pour Parcoursup ?', a: 'Oui. Parcoursup n\'impose pas de format particulier. L\'important, c\'est que ton CV soit lisible, professionnel et qu\'il te représente bien. Le modèle "Parcoursup" de PremierCV est conçu à cet effet.' },
      { q: 'Comment valoriser mon dossier si j\'ai peu d\'activités ?', a: 'Parle de ce que tu fais dans ta vie quotidienne. Aides-tu tes parents ? Fais-tu partie d\'un club sportif, même informel ? Regardes-tu des documentaires sur un sujet précis ? Tout ça peut se formuler positivement.' },
    ],
    related: ['cv-lyceen', 'cv-etudiant', 'cv-bts', 'cv-sans-experience'],
  },

  /* ── CV Alternance ──────────────────────────────────────────── */
  {
    slug:        'cv-alternance',
    template:    'alternance',
    title:       'CV Alternance gratuit – Modèle pour contrat d\'apprentissage | PremierCV',
    description: 'Crée ton CV pour une alternance en quelques minutes. Modèle gratuit, conseils pour trouver un contrat d\'apprentissage, PDF immédiat. Sans inscription.',
    h1:          'CV Alternance — Créer un CV pour trouver son contrat d\'apprentissage',
    badge:       'Alternance • Apprentissage',
    intro: [
      'Trouver une alternance, c\'est souvent la première vraie recherche d\'emploi. Ton CV doit convaincre une entreprise de te faire confiance pour un an ou deux — même si tu démarres à peine.',
      'PremierCV te propose un modèle de CV spécialement conçu pour les candidatures en alternance. Il est simple à remplir, moderne et adapté aux attentes des recruteurs pour un contrat d\'apprentissage ou de professionnalisation.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV pour une alternance ?',
      intro: 'Un bon CV d\'alternant combine ta formation visée et tes premières expériences. Voici ce que les recruteurs attendent :',
      items: [
        { label: 'Ta formation actuelle et visée', desc: 'Précise ton école ou CFA, le diplôme que tu prépares, la durée et le rythme d\'alternance (ex : 3 jours école / 2 jours entreprise).' },
        { label: 'Tes expériences', desc: 'Stages, jobs d\'été, petits boulots, bénévolat. Même une semaine en entreprise vaut la peine d\'être mentionnée.' },
        { label: 'Tes compétences techniques', desc: 'Logiciels liés à ton domaine (comptabilité, code, design, commerce…), certifications, outils professionnels.' },
        { label: 'Tes soft skills', desc: 'Ponctualité, autonomie, esprit d\'équipe, communication — les recruteurs cherchent quelqu\'un qui s\'intégrera bien.' },
        { label: 'Tes disponibilités', desc: 'Indique la date de début de ton alternance et le rythme. C\'est une info clé pour l\'employeur.' },
      ],
    },
    hookExample: {
      title: 'Exemple de phrase d\'accroche pour un CV d\'alternance',
      examples: [
        'Étudiant en 2ème année de BTS Management Commercial Opérationnel, je recherche une alternance de 12 mois à partir de septembre dans le secteur de la distribution et du commerce de détail.',
        'En formation Bachelor Ressources Humaines, je souhaite intégrer une entreprise en alternance pour développer mes compétences en recrutement, gestion de paie et droit du travail.',
        'Actuellement en Licence Pro Informatique, je recherche un contrat d\'apprentissage à partir de septembre pour mettre en pratique mes compétences en développement web et SQL.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser pour une alternance',
      items: [
        'Compétences techniques liées au domaine visé',
        'Maîtrise des outils bureautiques (Excel, Word, PowerPoint)',
        'Adaptabilité et apprentissage rapide',
        'Sens de l\'organisation et rigueur',
        'Communication écrite et orale',
        'Esprit d\'équipe et capacité à suivre les consignes',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV d\'alternance',
      items: [
        { label: 'Ne pas mentionner le rythme d\'alternance', desc: 'L\'employeur a besoin de savoir quand tu seras disponible. C\'est souvent la première chose qu\'il regarde.' },
        { label: 'Envoyer un CV trop générique', desc: 'Adapte ton CV au secteur et à l\'entreprise. Un CV commercial ne doit pas ressembler à un CV informatique.' },
        { label: 'Oublier de préciser ton école', desc: 'L\'entreprise doit savoir avec quel établissement elle va contractualiser. Mets le nom de ton CFA ou école en évidence.' },
        { label: 'Négliger la lettre de motivation', desc: 'Pour l\'alternance, la lettre complète le CV. Elle doit expliquer pourquoi cette entreprise en particulier.' },
        { label: 'Mentir sur tes compétences', desc: 'Tu seras testé très rapidement en entreprise. Mieux vaut dire que tu démarres et montrer ta motivation.' },
      ],
    },
    faq: [
      { q: 'Quel est le meilleur moment pour envoyer son CV en alternance ?', a: 'Entre mars et juin pour une rentrée en septembre. Mais certaines entreprises recrutent toute l\'année. Plus tôt tu commences, mieux c\'est — la concurrence est importante.' },
      { q: 'Faut-il avoir une expérience pour trouver une alternance ?', a: 'Non. Les entreprises qui prennent des alternants savent qu\'elles vont former. Ce qu\'elles cherchent, c\'est de la motivation, de la fiabilité et des bases dans le domaine.' },
      { q: 'Dois-je signer d\'abord avec l\'entreprise ou avec l\'école ?', a: 'Les deux doivent être d\'accord, mais généralement tu trouves l\'entreprise en premier, puis ton école valide et enregistre le contrat. Chaque établissement a ses procédures.' },
      { q: 'Puis-je postuler en alternance si je n\'ai pas encore été accepté dans une école ?', a: 'Oui. Beaucoup d\'entreprises acceptent les candidatures en cours de sélection. Précise dans ta lettre que tu es en attente d\'admission et que tu dois valider les deux acceptations.' },
      { q: 'Comment personnaliser mon CV pour chaque candidature en alternance ?', a: 'Adapte ta phrase d\'accroche à l\'entreprise, et si possible, mentionne un projet ou une valeur de l\'entreprise. Ça prend 5 minutes et ça change vraiment la perception.' },
    ],
    related: ['cv-bts', 'cv-etudiant', 'cv-job-etudiant', 'cv-premier-emploi'],
  },

  /* ── CV Job Étudiant ────────────────────────────────────────── */
  {
    slug:        'cv-job-etudiant',
    template:    'jobEtudiant',
    title:       'CV Job Étudiant gratuit – Modèle simple et efficace | PremierCV',
    description: 'Crée ton CV pour un job étudiant en quelques minutes. Modèle gratuit, conseils pratiques, téléchargement PDF immédiat. Sans inscription.',
    h1:          'CV Job Étudiant — Créer un CV simple et efficace pour travailler à côté des études',
    badge:       'Job étudiant • Temps partiel',
    intro: [
      'Travailler pendant les études, c\'est une excellente idée : ça finance tes études, ça t\'apporte de l\'expérience et ça montre aux futurs employeurs que tu sais gérer ta vie. Mais pour décrocher ce job, il te faut un CV convaincant.',
      'Bonne nouvelle : pour un job étudiant (caissier, serveur, vendeur, livreur, baby-sitter…), les recruteurs ne s\'attendent pas à un CV de cadre. Ils veulent voir ta disponibilité, ton sérieux et ta motivation. PremierCV t\'aide à créer ce CV en quelques minutes, gratuitement.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV pour un job étudiant ?',
      intro: 'Un CV pour un job étudiant doit être court, clair et direct. Une page suffit largement. Voici ce qu\'il faut inclure :',
      items: [
        { label: 'Tes disponibilités', desc: 'C\'est l\'info numéro un pour un job étudiant. Soirs, week-ends, vacances scolaires ? Précise-le clairement.' },
        { label: 'Tes expériences', desc: 'Même informelles : baby-sitting, aide dans une boutique familiale, service lors d\'un mariage, caisse à la fête de l\'école. Tout compte.' },
        { label: 'Ta formation', desc: 'Lycée, fac, BTS, IUT… Mention le diplôme que tu prépares et en quelle année tu es.' },
        { label: 'Tes compétences', desc: 'Permis (et véhicule si tu en as un), langues, logiciels, BAFA, PSC1, caisse enregistreuse…' },
        { label: 'Ta mobilité', desc: 'Indique si tu as un moyen de transport et dans quel périmètre tu peux te déplacer.' },
      ],
    },
    hookExample: {
      title: 'Exemple de phrase d\'accroche pour un CV job étudiant',
      examples: [
        'Étudiant en première année de licence d\'économie, disponible les week-ends et pendant toutes les vacances scolaires, je recherche un job de vendeur en boutique pour financer mes études.',
        'Lycéenne sérieuse et souriante, disponible le soir à partir de 18h et le week-end, je recherche un poste de serveuse dans un café ou restaurant proche de mon domicile.',
        'Étudiant polyvalent et dynamique, titulaire du permis B et disponible immédiatement, je souhaite intégrer une équipe de livraison ou de vente à temps partiel.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser pour un job étudiant',
      items: [
        'Disponibilité et flexibilité horaire',
        'Sens du service et de la relation client',
        'Ponctualité et fiabilité',
        'Réactivité et débrouillardise',
        'Capacité à travailler debout / en équipe / sous pression',
        'Permis B et véhicule (un vrai atout pour certains postes)',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV job étudiant',
      items: [
        { label: 'Ne pas préciser tes disponibilités', desc: 'C\'est la première chose que cherche l\'employeur. Mets-les en évidence dès le début du CV.' },
        { label: 'Un CV trop long', desc: 'Pour un job de caissier ou serveur, une demi-page à une page suffit. L\'employeur ne cherche pas un roman.' },
        { label: 'Postuler dans un domaine sans adapter ton CV', desc: 'Un CV pour un job de serveur ne ressemble pas à un CV pour un job de vendeur en librairie. Prends 5 minutes pour adapter.' },
        { label: 'Oublier ton numéro de téléphone', desc: 'Ça paraît évident, mais ça arrive. Vérifie que tes coordonnées sont bien visibles et correctes.' },
        { label: 'Exagérer tes expériences', desc: 'Mieux vaut dire "j\'ai parfois aidé à la boutique de mes parents" que d\'inventer un CDI fictif. La vérité se vérifie facilement.' },
      ],
    },
    faq: [
      { q: 'Combien d\'heures peut-on travailler quand on est étudiant ?', a: 'En France, pas de limite légale fixe pour les étudiants de plus de 18 ans. Mais la règle non-officielle est de ne pas dépasser 15-20h par semaine pour ne pas nuire à tes études. En dessous de 18 ans, des règles spécifiques s\'appliquent.' },
      { q: 'Ai-je besoin d\'un contrat pour travailler pendant mes études ?', a: 'Oui, absolument. Tout travail rémunéré doit faire l\'objet d\'un contrat (CDI, CDD, contrat étudiant, saisonnier…). Évite les arrangements "au noir" qui ne te protègent pas.' },
      { q: 'Puis-je travailler pendant les cours ?', a: 'Oui, si ton emploi du temps le permet. Beaucoup d\'étudiants travaillent en soirée ou le week-end. L\'essentiel est de ne pas compromettre tes études.' },
      { q: 'Le job étudiant compte-t-il comme expérience sur mon CV futur ?', a: 'Oui, complètement. Les recruteurs apprécient les candidats qui ont travaillé pendant leurs études — ça montre de la motivation, de l\'autonomie et une gestion du temps efficace.' },
    ],
    related: ['cv-lyceen', 'cv-etudiant', 'cv-job-ete', 'cv-sans-experience'],
  },

  /* ── CV Étudiant ────────────────────────────────────────────── */
  {
    slug:        'cv-etudiant',
    template:    'moderne',
    title:       'CV Étudiant gratuit – Modèle pour université et école | PremierCV',
    description: 'Crée ton CV étudiant gratuitement. Modèle clair pour licence, master, BTS, IUT. Téléchargement PDF immédiat, sans inscription.',
    h1:          'CV Étudiant — Créer un CV pour l\'université, l\'école ou la recherche de stage',
    badge:       'Étudiant • Licence • Master',
    intro: [
      'Que tu cherches un stage, un job à côté des cours, ou que tu prépares ton entrée dans la vie active, un CV bien construit est indispensable. En tant qu\'étudiant, tu n\'as peut-être pas encore une longue liste d\'emplois — et c\'est parfaitement normal.',
      'Sur PremierCV, tu peux créer ton CV étudiant gratuitement, le personnaliser selon ton profil, et le télécharger en PDF en quelques minutes. Aucun compte nécessaire.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV étudiant ?',
      intro: 'Ton CV doit refléter ton parcours académique et ce que tu as appris en dehors des cours. Voici les sections essentielles :',
      items: [
        { label: 'Ta formation', desc: 'Université ou école, diplôme en cours, spécialité, année. Mention les diplômes déjà obtenus (Bac, BTS, Licence…).' },
        { label: 'Tes stages et expériences', desc: 'Stages académiques, jobs d\'été, contrats étudiants, bénévolat, projets associatifs. Tout ce qui te donne un vécu professionnel.' },
        { label: 'Tes projets', desc: 'Projets de groupe, mémoires, recherches, applications créées, événements organisés. Les recruteurs adorent voir des réalisations concrètes.' },
        { label: 'Tes compétences', desc: 'Logiciels, langages de programmation, langues étrangères (avec niveau), outils spécifiques à ton domaine.' },
        { label: 'Tes activités', desc: 'Bureau d\'association, sport de compétition, créations artistiques, engagement citoyen — ça montre ton énergie et ta personnalité.' },
      ],
    },
    hookExample: {
      title: 'Exemple de phrase d\'accroche pour un CV étudiant',
      examples: [
        'Étudiant en Master 1 Marketing Digital, passionné par les réseaux sociaux et l\'analyse de données, je recherche un stage de 6 mois dans une agence de communication ou une startup.',
        'En deuxième année de Licence d\'Informatique, je cherche un contrat d\'alternance ou un stage pour mettre en pratique mes compétences en Python, JavaScript et bases de données.',
        'Étudiante en Licence de Droit, impliquée dans l\'association d\'aide juridictionnelle de mon université, je souhaite intégrer un cabinet d\'avocats en stage pour développer mes compétences pratiques.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser sur un CV étudiant',
      items: [
        'Maîtrise des outils bureautiques et numériques',
        'Langues étrangères (avec certification TOEIC, DELF si disponible)',
        'Compétences techniques propres à la formation',
        'Gestion de projet et travail en équipe',
        'Rédaction et communication',
        'Analyse et synthèse',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV étudiant',
      items: [
        { label: 'Mettre trop de détails sur chaque cours', desc: 'Cite ta formation et ta spécialité, pas le contenu de chaque TD. Les recruteurs savent ce qu\'un master de droit implique.' },
        { label: 'Négliger les projets universitaires', desc: 'Un mémoire, une startup fictive de cours, un projet de groupe bien mené — ce sont des preuves de compétences concrètes.' },
        { label: 'Ne pas adapter le CV au poste', desc: 'Un stage en marketing et un stage en finance n\'attendent pas le même CV. Relis l\'offre et ajuste tes mots.' },
        { label: 'CV de plus d\'une page pour les premières années', desc: 'En L1 ou L2, une page suffit. En master ou après plusieurs stages, deux pages peuvent se justifier.' },
        { label: 'Oublier les certifications', desc: 'TOEIC, PIX, permis, BAFA, certifications en ligne (Google, LinkedIn…) — elles valorisent vraiment ton profil.' },
      ],
    },
    faq: [
      { q: 'En quelle langue rédiger son CV étudiant ?', a: 'En français sauf si le poste ou l\'entreprise est dans un contexte international — là, un CV en anglais peut être demandé ou apprécié. Dans tous les cas, soigne l\'orthographe.' },
      { q: 'Un CV étudiant peut-il faire deux pages ?', a: 'En dessous de 3 ans d\'études, reste sur une page. Si tu as de nombreux stages et expériences (master, doubles diplômes, vie associative dense), deux pages se justifient.' },
      { q: 'Dois-je mettre mon GPA ou ma moyenne sur mon CV ?', a: 'En France, ce n\'est pas une pratique courante sauf si tu postules dans un contexte international ou si ta moyenne est vraiment bonne. Dans ce cas, tu peux l\'indiquer discrètement.' },
      { q: 'Comment gérer un trou dans mon parcours ?', a: 'Ne le cache pas. Que tu aies voyagé, traversé une période difficile, ou pris du temps pour toi — tu peux le formuler positivement comme une expérience de vie ou une pause réflexive.' },
      { q: 'Est-ce que mon mémoire de fin d\'études compte comme expérience ?', a: 'Oui, surtout s\'il est lié au domaine professionnel que tu vises. Résume-le en une ligne dans ta section formation ou projets.' },
    ],
    related: ['cv-alternance', 'cv-job-etudiant', 'cv-premier-emploi', 'cv-bts'],
  },

  /* ── CV Sans Expérience ─────────────────────────────────────── */
  {
    slug:        'cv-sans-experience',
    template:    'minimaliste',
    title:       'CV Sans Expérience gratuit – Créer un CV quand on démarre | PremierCV',
    description: 'Pas encore d\'expérience professionnelle ? Crée quand même un CV convaincant. Modèle gratuit, conseils adaptés, PDF immédiat. Sans inscription.',
    h1:          'CV Sans Expérience — Créer un CV convaincant quand on démarre de zéro',
    badge:       'Sans expérience • Débutant',
    intro: [
      'Pas d\'expérience professionnelle ? Tout le monde est passé par là. Tout le monde a eu un premier jour, un premier CV, une première candidature. Et tout le monde s\'est dit "mais qu\'est-ce que je vais mettre dedans ?"',
      'La réponse : bien plus de choses que tu ne le crois. Ton parcours scolaire, tes activités, tes projets personnels, tes valeurs, tes compétences. PremierCV t\'aide à structurer tout ça en un CV propre et professionnel — gratuitement.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV sans expérience professionnelle ?',
      intro: 'Même sans expérience, tu as des choses à dire. Voici comment construire un CV solide :',
      items: [
        { label: 'Ta formation', desc: 'C\'est la base. Lycée, études en cours ou terminées, spécialité, diplômes. Mets-la en évidence — c\'est souvent ton principal atout.' },
        { label: 'Tes expériences informelles', desc: 'Baby-sitting, aide aux voisins, participation à une fête scolaire, vente de gâteaux, organisation d\'un événement entre amis. Tout peut se formuler professionnellement.' },
        { label: 'Tes projets personnels', desc: 'Tu as créé un site web, une chaîne YouTube, un compte Instagram thématique, une application, un roman ? Ce sont des preuves de compétences réelles.' },
        { label: 'Ton bénévolat et engagement', desc: 'Association, collecte alimentaire, aide aux devoirs, animation d\'un club — ça montre ton sens des responsabilités.' },
        { label: 'Tes compétences et softs skills', desc: 'Langues, outils, mais aussi qualités humaines : ponctualité, curiosité, capacité d\'apprentissage rapide, débrouillardise.' },
      ],
    },
    hookExample: {
      title: 'Exemple de phrase d\'accroche sans expérience',
      examples: [
        'Jeune diplômé du Bac ES, sérieux et motivé, je recherche un premier emploi ou stage dans le domaine du commerce pour acquérir une première expérience professionnelle.',
        'Passionnée par la communication et les réseaux sociaux, j\'ai créé et géré pendant 2 ans un blog culinaire suivi par 500 abonnés. Je cherche mon premier poste dans le marketing digital.',
        'Curieux et débrouillard, j\'ai développé des compétences en informatique de manière autodidacte. Je recherche une opportunité de stage ou d\'alternance pour mettre en pratique mes connaissances en développement web.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser sans expérience',
      items: [
        'Capacité d\'apprentissage rapide (à mettre en évidence !)',
        'Compétences numériques auto-apprises',
        'Langues étrangères',
        'Réalisations personnelles (projets, créations, blogs…)',
        'Engagement bénévole ou associatif',
        'Soft skills : curiosité, adaptabilité, rigueur',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV sans expérience',
      items: [
        { label: 'Laisser la section expérience vide', desc: 'Plutôt que "Aucune expérience", renomme la section "Projets et activités" et remplis-la avec tes réalisations personnelles.' },
        { label: 'Écrire "Je n\'ai pas d\'expérience mais…"', desc: 'Ne t\'excuse pas. Mets en avant ce que tu as, pas ce qui te manque. Tous les recruteurs savent que tu démarres.' },
        { label: 'Un CV vide ou minimaliste à l\'extrême', desc: 'Même sans emploi, tu as des choses à raconter. Prends le temps de chercher et d\'organiser tes atouts.' },
        { label: 'Postuler à des postes qui exigent de l\'expérience', desc: 'Lis attentivement les offres. Certains postes nécessitent vraiment de l\'expérience. Cible des offres "débutant accepté", "juniors bienvenus" ou "premier emploi".' },
        { label: 'Oublier de personnaliser', desc: 'Un CV sans expérience doit encore plus montrer ta motivation pour CE poste en particulier. Personnalise ta phrase d\'accroche à chaque candidature.' },
      ],
    },
    faq: [
      { q: 'Comment trouver un emploi sans expérience ?', a: 'En ciblant les offres "débutants acceptés", en faisant des candidatures spontanées, en utilisant ton réseau (famille, amis, anciens profs), et en mettant en avant ta motivation et tes compétences non-professionnelles. Les stages et alternances sont aussi d\'excellents points de départ.' },
      { q: 'Est-ce que les projets personnels comptent sur un CV ?', a: 'Oui, vraiment. Un recruteur qui voit que tu as créé une application, animé un blog ou monté une association sait que tu es capable de t\'investir. C\'est exactement ce qu\'il cherche.' },
      { q: 'Comment formuler une expérience informelle sur un CV ?', a: 'Utilise le même format qu\'une expérience classique : un titre (ex : "Animation d\'un blog culinaire"), la période, et 2-3 points sur ce que tu as fait concrètement (gestion des réseaux, rédaction, photographie…).' },
      { q: 'Dois-je mentionner que je n\'ai pas d\'expérience dans ma lettre de motivation ?', a: 'Non. Ta lettre doit mettre en avant ton enthousiasme, ta motivation et ce que tu peux apporter — pas expliquer ce qui te manque. Le recruteur voit déjà ton CV.' },
      { q: 'Quel secteur est le plus ouvert aux profils sans expérience ?', a: 'La restauration, le commerce de détail, la vente, la logistique et les services à la personne recrutent régulièrement des profils sans expérience. Les startups aussi, si tu montres de l\'initiative.' },
    ],
    related: ['cv-lyceen', 'cv-premier-emploi', 'cv-job-etudiant', 'cv-stage-3eme'],
  },

  /* ── CV Premier Emploi ──────────────────────────────────────── */
  {
    slug:        'cv-premier-emploi',
    template:    'premierEmploi',
    title:       'CV Premier Emploi gratuit – Modèle pour jeune diplômé | PremierCV',
    description: 'Tu cherches ton premier emploi après tes études ? Crée un CV convaincant gratuitement. Modèle adapté aux jeunes diplômés, PDF immédiat, sans inscription.',
    h1:          'CV Premier Emploi — Créer un CV efficace pour entrer dans la vie active',
    badge:       'Premier emploi • Jeune diplômé',
    intro: [
      'La fin des études, c\'est excitant — et un peu stressant. Ton premier vrai emploi est là, quelque part. Mais entre les offres qui demandent "3 ans d\'expérience" et les concours internes réservés aux seniors, trouver sa place n\'est pas toujours simple.',
      'Ton CV de premier emploi doit être honnête sur ton niveau d\'expérience, mais ambitieux dans la valorisation de ton parcours. PremierCV te propose un modèle gratuit adapté aux jeunes diplômés, à télécharger en PDF en quelques minutes.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV de premier emploi ?',
      intro: 'Pour un premier emploi, ton diplôme récent et tes stages sont tes meilleurs atouts. Voici comment construire un CV solide :',
      items: [
        { label: 'Ton diplôme récent', desc: 'Mets ta formation en tête du CV si tu viens de terminer tes études. Précise le diplôme, l\'école, la mention et l\'année d\'obtention.' },
        { label: 'Tes stages', desc: 'Chaque stage compte. Décris ce que tu as fait concrètement, pas juste l\'intitulé du poste. "J\'ai créé une campagne emailing qui a augmenté le taux d\'ouverture de 20%" vaut mieux que "Stage en marketing".' },
        { label: 'Tes projets de fin d\'études', desc: 'Mémoire, projet de groupe, startup fictive, concours — ces réalisations prouvent que tu sais travailler en conditions réelles.' },
        { label: 'Tes jobs étudiants', desc: 'Même une caisse au supermarché ou du baby-sitting montre de la débrouillardise et de l\'autonomie.' },
        { label: 'Tes compétences techniques', desc: 'Logiciels, langages, outils spécifiques au métier visé. Sois précis et honnête sur ton niveau.' },
      ],
    },
    hookExample: {
      title: 'Exemple de phrase d\'accroche pour un premier emploi',
      examples: [
        'Diplômée d\'un Master en Communication des Entreprises avec mention, ayant effectué deux stages en agence de relations publiques, je recherche mon premier CDI dans un département communication.',
        'Jeune diplômé d\'un BTS Comptabilité Gestion, rigoureux et organisé, je recherche un poste de comptable ou assistant comptable pour démarrer ma carrière dans un cabinet ou une PME.',
        'Ingénieur en Informatique diplômé de l\'INSA, spécialisé en développement web full-stack, je recherche mon premier emploi dans une équipe technique produit ou une startup tech.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser pour un premier emploi',
      items: [
        'Compétences techniques récentes et actualisées (formations récentes)',
        'Stages concrets avec des résultats mesurables',
        'Capacité d\'apprentissage rapide et envie d\'évoluer',
        'Maîtrise des outils numériques professionnels',
        'Langues étrangères (TOEIC, certifications)',
        'Soft skills : rigueur, prise d\'initiative, travail en équipe',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV de premier emploi',
      items: [
        { label: 'Postuler à des postes "confirmés" ou "senior"', desc: 'Lis attentivement les offres. Un poste qui exige 5 ans d\'expérience n\'est pas fait pour toi (pour l\'instant).' },
        { label: 'Un CV trop universitaire', desc: 'Liste de cours, programme d\'études détaillé — les recruteurs n\'ont pas besoin de ça. Ils veulent voir ce que tu as fait, pas ce que tu as appris en théorie.' },
        { label: 'Négliger les réalisations chiffrées', desc: 'Même en stage : "j\'ai géré un fichier de 800 clients" ou "j\'ai réduit le délai de traitement de 30%" — ça parle aux recruteurs.' },
        { label: 'Un CV identique pour tous les secteurs', desc: 'Adapte ton CV selon que tu postules dans une startup, une PME ou un grand groupe. Le ton, la forme et les mots-clés changent.' },
        { label: 'Ne pas inclure de lettre de motivation', desc: 'Pour un premier emploi, la lettre est souvent indispensable. Elle raconte ton histoire et justifie ta candidature spontanée.' },
      ],
    },
    faq: [
      { q: 'Un premier emploi peut-il mener à un CDI rapidement ?', a: 'Oui. Beaucoup d\'entreprises transforment un CDD ou une période d\'essai en CDI si ça se passe bien. L\'important est de bien choisir ton premier poste et de t\'y investir pleinement.' },
      { q: 'Dois-je accepter n\'importe quel premier emploi ?', a: 'Pas forcément. Si tu peux te le permettre, prends le temps de cibler des postes en lien avec ton projet professionnel. Ton premier emploi orientera ta carrière.' },
      { q: 'Comment se préparer à un entretien pour un premier emploi ?', a: 'Renseigne-toi sur l\'entreprise, prépare des exemples concrets de ce que tu as fait lors de tes stages, et prépare la question "Pourquoi vous ?" avec une réponse sincère.' },
      { q: 'Faut-il un réseau pour trouver son premier emploi ?', a: 'C\'est un avantage, mais pas une obligation. Beaucoup de premiers emplois se trouvent via des candidatures en ligne. N\'hésite pas à solliciter tes anciens tuteurs de stage ou profs.' },
      { q: 'Est-ce normal de ne pas trouver tout de suite ?', a: 'Oui, complètement. La recherche d\'emploi prend du temps. En moyenne, un jeune diplômé met 3 à 6 mois pour trouver son premier poste. Continue de postuler, d\'améliorer ton CV et de préparer tes entretiens.' },
    ],
    related: ['cv-etudiant', 'cv-alternance', 'cv-sans-experience', 'cv-bts'],
  },

  /* ── CV Stage 3ème ──────────────────────────────────────────── */
  {
    slug:        'cv-stage-3eme',
    template:    'minimaliste',
    title:       'CV Stage de 3ème gratuit – Modèle simple pour collégien | PremierCV',
    description: 'Crée ton CV pour le stage de 3ème en quelques minutes. Modèle très simple et gratuit, adapté aux collégiens. Téléchargement PDF, sans inscription.',
    h1:          'CV Stage de 3ème — Créer son tout premier CV pour le stage d\'observation',
    badge:       'Collège • Stage 3ème',
    intro: [
      'Le stage de 3ème, c\'est souvent le premier contact avec le monde du travail. Et pour décrocher le stage qui t\'intéresse vraiment, un CV peut faire la différence — même à 14 ans.',
      'Pas de panique : un CV de stage de 3ème est très simple. Tu n\'as pas besoin d\'expérience professionnelle, et personne ne s\'attend à en trouver. Ce qu\'on veut voir, c\'est qui tu es, ce qui t\'intéresse et pourquoi tu as envie de découvrir ce secteur.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV de stage de 3ème ?',
      intro: 'Ton CV doit tenir sur une demi-page à une page. Voici ce qu\'il faut y mettre :',
      items: [
        { label: 'Tes informations personnelles', desc: 'Prénom, nom, âge (ou date de naissance), email (celui de tes parents si tu n\'en as pas), téléphone.' },
        { label: 'Ta scolarité', desc: 'Collège, classe de 3ème, année scolaire. Tu peux ajouter tes matières fortes si elles sont liées au stage.' },
        { label: 'Tes centres d\'intérêt', desc: 'C\'est la section la plus importante pour un stage de 3ème. Sport, musique, informatique, cuisine, bricolage, arts — ce que tu aimes dans la vie.' },
        { label: 'Activités et responsabilités', desc: 'Délégué de classe, participation à un club, aide aux petits voisins, cours de sport, scout, fanfare — tout ce qui montre que tu es actif et impliqué.' },
        { label: 'Pourquoi ce secteur', desc: 'Une phrase pour expliquer ce qui t\'attire dans le domaine que tu veux découvrir. C\'est souvent la partie la plus lue par le professionnel.' },
      ],
    },
    hookExample: {
      title: 'Exemple de phrase d\'accroche pour un stage de 3ème',
      examples: [
        'Collégien en classe de 3ème passionné par l\'informatique et la programmation, je souhaite découvrir le monde du développement web lors d\'un stage d\'observation.',
        'Élève sérieux et curieux, intéressé par les métiers de la santé depuis toujours, je recherche un stage d\'observation dans une clinique ou un cabinet médical.',
        'Passionnée par la mode et le stylisme, je souhaite découvrir le quotidien d\'une boutique de vêtements ou d\'un créateur lors de mon stage de 3ème.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser pour un stage de 3ème',
      items: [
        'Curiosité et envie d\'apprendre',
        'Ponctualité et sérieux',
        'Compétences numériques (utilisation d\'un ordinateur, d\'Internet)',
        'Langues étrangères (anglais, espagnol…)',
        'Activités artistiques ou créatives',
        'Sens des responsabilités (délégué, animateur…)',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV de stage de 3ème',
      items: [
        { label: 'Un CV trop long', desc: 'Une demi-page suffit pour un stage de 3ème. Ce n\'est pas la quantité qui compte, c\'est la clarté.' },
        { label: 'Oublier d\'expliquer pourquoi ce secteur', desc: 'C\'est ce que le professionnel veut comprendre. Pourquoi lui ? Pourquoi ce métier ? Une phrase suffit.' },
        { label: 'Ne rien mettre dans "centres d\'intérêt"', desc: 'Pour un stage de 3ème, c\'est souvent la section la plus importante. Elle montre qui tu es.' },
        { label: 'Un email peu sérieux', desc: 'Si ton email est du style "superchaton2012@yahoo.fr", crée une adresse plus sobre ou utilise celle d\'un de tes parents pour cette démarche.' },
      ],
    },
    faq: [
      { q: 'Le stage de 3ème est-il obligatoire ?', a: 'Oui, en France, le stage de 3ème (aussi appelé stage d\'observation ou séquence d\'observation en milieu professionnel) est obligatoire pour tous les élèves de 3ème. Il dure généralement une semaine.' },
      { q: 'Comment trouver un stage de 3ème ?', a: 'Par le réseau familial (parents, oncles, voisins, amis de la famille), en déposant ton CV en main propre, ou en envoyant des emails directement à des entreprises qui t\'intéressent. Le bouche-à-oreille fonctionne très bien à ce stade.' },
      { q: 'Ai-je besoin d\'un contrat pour un stage de 3ème ?', a: 'Oui. Ton école prépare une convention de stage que tu fais signer par l\'entreprise. Sans cette convention, le stage ne peut pas être validé. Demande à ton professeur principal.' },
      { q: 'Puis-je faire mon stage dans n\'importe quelle entreprise ?', a: 'Oui, dans la grande majorité des cas. N\'importe quelle entreprise, association, administration peut accueillir un stagiaire de 3ème, du moment qu\'il y a un adulte responsable de ton suivi.' },
    ],
    related: ['cv-lyceen', 'cv-sans-experience', 'cv-job-ete'],
  },

  /* ── CV BTS ─────────────────────────────────────────────────── */
  {
    slug:        'cv-bts',
    template:    'bts',
    title:       'CV BTS gratuit – Modèle pour étudiant en BTS | PremierCV',
    description: 'Crée ton CV BTS gratuitement. Modèle adapté aux formations BTS, conseils pour valoriser ton stage, PDF immédiat, sans inscription.',
    h1:          'CV BTS — Créer un CV professionnel pour sa formation BTS',
    badge:       'BTS • Formation courte',
    intro: [
      'Le BTS est une formation professionnalisante — et ton CV doit le refléter. Que tu cherches un stage obligatoire, une alternance ou ton premier emploi après l\'obtention de ton diplôme, tu as besoin d\'un CV qui montre ta spécialisation et ton sérieux.',
      'PremierCV propose un modèle de CV spécialement conçu pour les étudiants en BTS. Simple, professionnel, adapté aux attentes des entreprises qui recrutent dans ton secteur.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV BTS ?',
      intro: 'Un CV BTS doit mettre en avant ta formation et tes stages. Voici les sections essentielles :',
      items: [
        { label: 'Ton BTS', desc: 'Lycée ou établissement, intitulé exact du BTS (MCO, SIO, NDRC, GPME, CGE…), année en cours. Mention le Bac qui t\'a permis d\'intégrer le BTS.' },
        { label: 'Tes stages en entreprise', desc: 'Les stages du BTS sont souvent obligatoires et substantiels. Décris ce que tu as fait concrètement, pas juste l\'intitulé.' },
        { label: 'Tes compétences professionnelles', desc: 'Spécifiques à ton BTS : logiciels de comptabilité, outils de vente, langages informatiques, outils de gestion… Sois précis.' },
        { label: 'Tes projets ou réalisations', desc: 'Certains BTS incluent des projets notés, des rapports de stage publiés ou des participations à des concours. Mentionne-les.' },
        { label: 'Tes compétences transversales', desc: 'Langues (avec niveau), pack Office, rigueur, relation client — adapte selon ton BTS.' },
      ],
    },
    hookExample: {
      title: 'Exemple de phrase d\'accroche pour un CV BTS',
      examples: [
        'Étudiant en 2ème année de BTS Management Commercial Opérationnel, ayant effectué un stage de 8 semaines dans une grande surface, je recherche une alternance ou un premier emploi dans le commerce et la distribution.',
        'En BTS Services Informatiques aux Organisations option SLAM, passionné par le développement d\'applications, je cherche un stage ou une alternance pour mettre en pratique mes compétences en Java et SQL.',
        'Étudiante en BTS Gestion de la PME, rigoureuse et organisée, je recherche un stage de fin d\'année dans une PME pour consolider mes compétences en gestion administrative et comptable.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser sur un CV BTS',
      items: [
        'Compétences techniques spécifiques au BTS (logiciels, outils métier)',
        'Expérience stage entreprise (avec résultats concrets)',
        'Maîtrise pack Office (Word, Excel, PowerPoint)',
        'Langues étrangères (anglais professionnel au minimum)',
        'Relation client / sens commercial (pour BTS commerciaux)',
        'Rigueur, organisation et sens des responsabilités',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV BTS',
      items: [
        { label: 'Ne pas préciser l\'intitulé exact du BTS', desc: '"BTS Commerce" est vague. "BTS Management Commercial Opérationnel (MCO)" est précis et montre que tu connais ta filière.' },
        { label: 'Décrire son stage de manière trop générique', desc: '"J\'ai effectué toutes les tâches commerciales" ne veut rien dire. Cite des exemples concrets : prospection téléphonique, gestion des stocks, accueil client…' },
        { label: 'Ignorer les compétences liées au secteur', desc: 'Un CV BTS Comptabilité et un CV BTS Communication n\'ont pas les mêmes mots-clés. Adapte tes compétences à ton domaine.' },
        { label: 'Ne pas mentionner le Bac obtenu', desc: 'Précise ton Bac (Pro, Général, Techno) et ta filière d\'entrée — les recruteurs regardent d\'où tu viens.' },
        { label: 'CV de plus d\'une page en première année', desc: 'En BTS 1, une page suffit. En BTS 2 avec plusieurs stages, une page et demie peut se justifier.' },
      ],
    },
    faq: [
      { q: 'Est-il possible de continuer ses études après un BTS ?', a: 'Oui. Un BTS peut mener à une Licence Pro en 1 an, une Licence générale en 1 ou 2 ans, ou une école de commerce/spécialité via des passerelles. Beaucoup d\'étudiants en BTS poursuivent ensuite en alternance.' },
      { q: 'Le BTS est-il reconnu par les entreprises ?', a: 'Absolument. Le BTS est un diplôme d\'État de niveau Bac+2, très apprécié pour son caractère professionnalisant. Dans de nombreux secteurs (commerce, informatique, gestion, immobilier…), les BTS sont très recherchés.' },
      { q: 'Faut-il un stage en BTS ?', a: 'Oui, dans la quasi-totalité des BTS, les stages en entreprise sont obligatoires (de 8 à 22 semaines selon la filière). Ce sont souvent les éléments les plus valorisants de ton CV.' },
      { q: 'Comment trouver un stage pour son BTS ?', a: 'Via les offres de ton lycée, des job boards (Indeed, APEC, LinkedIn), des candidatures spontanées, et ton réseau. Plus tu commences tôt (dès octobre-novembre pour un stage de février), mieux c\'est.' },
      { q: 'Un BTS en alternance ou en formation initiale, ça change quoi sur le CV ?', a: 'En alternance, tu as déjà une vraie expérience en entreprise à valoriser. En formation initiale, tu as tes stages obligatoires. Les deux sont valorisants, mais l\'alternance te donne souvent plus de matière à raconter.' },
    ],
    related: ['cv-alternance', 'cv-etudiant', 'cv-premier-emploi', 'cv-job-etudiant'],
  },

  /* ── CV Job d'Été ───────────────────────────────────────────── */
  {
    slug:        'cv-job-ete',
    template:    'jobEtudiant',
    title:       'CV Job d\'Été gratuit – Modèle pour travailler pendant les vacances | PremierCV',
    description: 'Crée ton CV pour un job d\'été en quelques minutes. Modèle gratuit, conseils pratiques pour décrocher un emploi saisonnier. PDF immédiat, sans inscription.',
    h1:          'CV Job d\'Été — Créer un CV pour travailler pendant les vacances',
    badge:       'Job d\'été • Saisonnier',
    intro: [
      'Hôtellerie, restauration, vente, animation, cueillette, tourisme… Les jobs d\'été sont partout. Et pour en décrocher un bon, tu as besoin d\'un CV simple, clair et disponible en PDF.',
      'PremierCV te permet de créer ton CV pour un job d\'été gratuitement, sans compte, sans abonnement. Tu remplis tes informations, tu choisis un modèle, tu télécharges. C\'est tout.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV pour un job d\'été ?',
      intro: 'Pour un emploi saisonnier, les recruteurs cherchent de la disponibilité, de la fiabilité et de la motivation. Voici ce qu\'il faut inclure :',
      items: [
        { label: 'Tes dates de disponibilité', desc: 'C\'est la première chose que regardera un recruteur. Indique clairement : "Disponible du 1er juillet au 31 août" par exemple.' },
        { label: 'Tes expériences passées', desc: 'Jobs d\'été précédents, stages, petits boulots, services rendus. Même court, même informel — tout ça montre que tu sais travailler.' },
        { label: 'Ta formation', desc: 'Lycée, fac, BTS en cours. Précise simplement ta classe ou ton niveau d\'études.' },
        { label: 'Tes compétences utiles', desc: 'Permis (et véhicule), langues étrangères (très utile dans le tourisme), BAFA (animation), expérience en restauration, physique…' },
        { label: 'Ta mobilité', desc: 'Indiquer que tu es mobile ou que tu peux te loger sur place est un vrai plus pour les jobs saisonniers.' },
      ],
    },
    hookExample: {
      title: 'Exemple de phrase d\'accroche pour un job d\'été',
      examples: [
        'Lycéen disponible du 5 juillet au 25 août, motivé et habitué au travail en équipe, je recherche un job d\'été dans la restauration ou la vente pour ma deuxième saison estivale.',
        'Étudiante en Licence d\'Anglais, parfaitement bilingue, disponible tout l\'été et mobile, je cherche un emploi saisonnier dans le secteur du tourisme ou de l\'hôtellerie.',
        'Titulaire du BAFA et ayant animé deux séjours de vacances l\'été dernier, je recherche un poste d\'animateur ou moniteur dans un centre de loisirs ou une colonie pour l\'été.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser pour un job d\'été',
      items: [
        'Disponibilité totale sur la période',
        'Mobilité géographique (si tu peux te déplacer)',
        'Résistance physique et capacité à travailler debout',
        'Langues étrangères (très valorisé dans le tourisme)',
        'BAFA ou PSC1 (atouts majeurs pour l\'animation)',
        'Expériences saisonnières précédentes',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV job d\'été',
      items: [
        { label: 'Ne pas indiquer tes dates de disponibilité', desc: 'C\'est la première info que cherche un recruteur saisonnier. Mets-la en évidence dès le début de ton CV.' },
        { label: 'Postuler trop tard', desc: 'Les bonnes offres de jobs d\'été se remplissent souvent entre mars et avril. En juin, les meilleures places sont prises.' },
        { label: 'Envoyer un CV trop long', desc: 'Pour un job saisonnier, une demi-page à une page suffit amplement. Clareté et efficacité sont les maîtres-mots.' },
        { label: 'Oublier de préciser si tu peux te loger', desc: 'Pour les postes éloignés (stations, campings, bateaux…), ta capacité à te loger sur place est souvent décisive.' },
        { label: 'Négliger la candidature spontanée', desc: 'Les jobs d\'été se trouvent souvent en allant directement voir le patron, CV en main, bien avant la saison.' },
      ],
    },
    faq: [
      { q: 'Quel âge minimum pour un job d\'été ?', a: 'À 14 ans, tu peux travailler pendant les vacances scolaires avec accord parental, mais dans des conditions encadrées. À 16 ans, tu peux travailler avec accord parental dans la plupart des secteurs. À 18 ans, aucune restriction. Certains jobs (nuit, machines dangereuses) restent limités aux majeurs.' },
      { q: 'Comment trouver un bon job d\'été ?', a: 'Via des sites comme Indeed, JobEté.com, Studyrama Jobs, les agences d\'intérim locales, et surtout en te déplaçant physiquement avec ton CV. La restauration, l\'hôtellerie et le commerce embauchent souvent sur présentation directe.' },
      { q: 'Un job d\'été compte-t-il sur un CV futur ?', a: 'Oui ! Chaque expérience montre que tu sais travailler, t\'adapter et gérer une activité. C\'est précieux même dans les secteurs très différents de ton domaine d\'études.' },
      { q: 'Peut-on toucher des aides sociales en faisant un job d\'été ?', a: 'Ça dépend de ta situation. En général, un étudiant boursier qui travaille l\'été conserve sa bourse, mais mieux vaut vérifier auprès du CROUS selon ta situation personnelle.' },
    ],
    related: ['cv-lyceen', 'cv-job-etudiant', 'cv-sans-experience', 'cv-stage-3eme'],
  },
]

/* ── Table de correspondance slug → données ────────────────────────────── */
export const SEO_PAGES_MAP = Object.fromEntries(SEO_PAGES.map(p => [p.slug, p]))

/* ── Noms affichables pour les liens internes ──────────────────────────── */
export const SEO_PAGE_LABELS = {
  'cv-lyceen':        'CV Lycéen',
  'cv-parcoursup':    'CV Parcoursup',
  'cv-alternance':    'CV Alternance',
  'cv-job-etudiant':  'CV Job Étudiant',
  'cv-etudiant':      'CV Étudiant',
  'cv-sans-experience': 'CV Sans Expérience',
  'cv-premier-emploi':  'CV Premier Emploi',
  'cv-stage-3eme':    'CV Stage de 3ème',
  'cv-bts':           'CV BTS',
  'cv-job-ete':       "CV Job d'Été",
}
