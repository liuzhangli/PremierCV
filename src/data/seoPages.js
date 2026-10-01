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
    related: ['cv-parcoursup', 'cv-job-ete', 'cv-stage-seconde', 'cv-bac-pro'],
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
    related: ['cv-apprentissage', 'cv-bts', 'cv-bac-pro', 'cv-etudiant'],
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
    related: ['cv-restauration', 'cv-vente', 'cv-baby-sitting', 'cv-job-ete'],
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
    related: ['cv-job-etudiant', 'cv-service-civique', 'cv-interim', 'cv-vente'],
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
    related: ['cv-service-civique', 'cv-interim', 'cv-stage-seconde', 'cv-cap'],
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
    related: ['cv-interim', 'cv-vente', 'cv-apprentissage', 'cv-premier-emploi'],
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
    related: ['cv-vente', 'cv-interim', 'cv-etudiant', 'cv-alternance'],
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
    related: ['cv-stage-seconde', 'cv-lyceen', 'cv-cap', 'cv-baby-sitting'],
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
    related: ['cv-apprentissage', 'cv-alternance', 'cv-vente', 'cv-premier-emploi'],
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
    related: ['cv-animateur-bafa', 'cv-restauration', 'cv-baby-sitting', 'cv-job-etudiant'],
  },

  /* ═══════════════════════════════════════════════════════════════════════
     Deuxième série de pages : filières et secteurs qui recrutent le plus
     de profils débutants. Chaque page vise une requête précise plutôt que
     « faire un CV », trop concurrentielle.
  ═══════════════════════════════════════════════════════════════════════ */

  /* ── CV Bac Pro ─────────────────────────────────────────────── */
  {
    slug:        'cv-bac-pro',
    template:    'lyceePro',
    title:       'CV Bac Pro gratuit – Modèle pour élèves de lycée professionnel | PremierCV',
    description: 'Crée ton CV de Bac Pro en quelques minutes. Modèle gratuit adapté aux PFMP, stages et alternances. Téléchargement PDF immédiat, sans inscription.',
    h1:          'CV Bac Pro — Le modèle qui met tes périodes en entreprise en avant',
    badge:       'Bac Pro • Lycée professionnel',
    intro: [
      'En Bac Pro, tu passes déjà 22 semaines en entreprise sur trois ans. C\'est un vrai avantage face aux élèves de filière générale : tu as des choses concrètes à raconter. Encore faut-il les présenter correctement.',
      'PremierCV te propose un modèle de CV Bac Pro gratuit, pensé pour valoriser tes PFMP, tes gestes techniques et ton sérieux. Tu remplis, tu télécharges en PDF.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV de Bac Pro ?',
      intro: 'Le recruteur veut savoir ce que tu sais faire de tes mains et de ta tête. Sois concret :',
      items: [
        { label: 'Ta spécialité exacte', desc: 'Bac Pro MCV, ASSP, MELEC, Cuisine, Logistique… Écris l\'intitulé complet, pas seulement « Bac Pro ».' },
        { label: 'Tes PFMP', desc: 'Chaque période en entreprise est une expérience. Nom de l\'entreprise, dates, ville, et surtout ce que tu y faisais concrètement.' },
        { label: 'Tes gestes techniques', desc: 'Machines utilisées, logiciels, normes d\'hygiène, habilitations. C\'est ce qui te distingue d\'un lycéen général.' },
        { label: 'Tes habilitations et certificats', desc: 'PSC1, habilitation électrique, HACCP, CACES, permis. Ils valent de l\'or dans les métiers techniques.' },
        { label: 'Ta ponctualité et ton assiduité', desc: 'Beaucoup d\'employeurs recrutent d\'abord sur la fiabilité. Si tes bulletins le montrent, dis-le.' },
      ],
    },
    hookExample: {
      title: 'Exemples de phrase d\'accroche pour un CV Bac Pro',
      examples: [
        'Élève de Terminale Bac Pro MELEC, déjà 16 semaines de PFMP en installation électrique résidentielle, je recherche une alternance pour préparer un BTS Électrotechnique.',
        'Élève de Première Bac Pro ASSP, à l\'aise avec les personnes âgées et titulaire du PSC1, je recherche une PFMP en EHPAD pour approfondir l\'accompagnement au quotidien.',
        'Élève de Terminale Bac Pro Cuisine, formé aux normes HACCP et habitué au rythme du service, je recherche un poste de commis en brigade.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser sur un CV Bac Pro',
      items: [
        'Maîtrise des gestes techniques de ta spécialité',
        'Respect des consignes de sécurité et des normes',
        'Habilitations professionnelles (électrique, HACCP, CACES…)',
        'Travail en équipe et rendu compte à un chef',
        'Ponctualité et régularité — très regardées en entreprise',
        'Lecture de plans, notices ou fiches techniques',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV Bac Pro',
      items: [
        { label: 'Écrire seulement « stage »', desc: 'Une PFMP est une période de formation en milieu professionnel. Nomme l\'entreprise et décris les tâches réelles.' },
        { label: 'Oublier tes habilitations', desc: 'Un CACES ou une habilitation électrique peut décider d\'une embauche. Ne les laisse pas au fond du tiroir.' },
        { label: 'Rester vague sur la spécialité', desc: '« Bac Pro » ne dit rien à un recruteur. « Bac Pro Métiers du Commerce et de la Vente » est parlant.' },
        { label: 'Négliger la présentation', desc: 'Même dans les métiers manuels, un CV brouillon donne une mauvaise première impression.' },
        { label: 'Ne pas adapter selon l\'entreprise', desc: 'Un CV pour un artisan et un CV pour une grande enseigne ne mettent pas les mêmes choses en avant.' },
      ],
    },
    faq: [
      { q: 'Faut-il mettre les PFMP dans les expériences ?', a: 'Oui, absolument. Ce sont de vraies expériences professionnelles encadrées. Indique l\'entreprise, la ville, les dates et surtout les tâches que tu réalisais.' },
      { q: 'Comment décrire une PFMP quand on a peu fait ?', a: 'Décris ce que tu as observé et appris, pas seulement exécuté. « Observation du montage d\'armoires électriques, aide au tirage de câbles » est honnête et valorisant.' },
      { q: 'Peut-on faire un Bac Pro en alternance ?', a: 'Oui, de nombreux Bac Pro existent en apprentissage. Le CV est alors le document central de ta recherche d\'employeur — soigne-le.' },
      { q: 'Quel modèle choisir pour un CV Bac Pro ?', a: 'Le modèle « Lycée Pro » est fait pour ça : clair, lisible, sans fioritures. « Alternance » convient bien si tu cherches un contrat d\'apprentissage.' },
    ],
    related: ['cv-cap', 'cv-apprentissage', 'cv-alternance', 'cv-lyceen'],
  },

  /* ── CV CAP ─────────────────────────────────────────────────── */
  {
    slug:        'cv-cap',
    template:    'lyceePro',
    title:       'CV CAP gratuit – Modèle simple pour trouver un stage ou un apprentissage | PremierCV',
    description: 'Modèle de CV CAP gratuit et simple à remplir. Idéal pour décrocher un apprentissage ou un stage. Téléchargement PDF, sans inscription.',
    h1:          'CV CAP — Un CV simple pour décrocher ton apprentissage',
    badge:       'CAP • Apprentissage',
    intro: [
      'En CAP, le CV sert surtout à une chose : trouver un patron. Les employeurs qui recrutent des apprentis ne cherchent pas un parcours brillant, ils cherchent quelqu\'un de sérieux, motivé et présent.',
      'Ce modèle de CV CAP est volontairement simple. Une page, des rubriques claires, aucune fioriture. Gratuit, sans compte à créer.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV de CAP ?',
      intro: 'Va à l\'essentiel : un employeur d\'artisanat lit un CV en trente secondes.',
      items: [
        { label: 'Ton CAP et ton établissement', desc: 'CAP Cuisine, Coiffure, Menuiserie, Petite Enfance… avec le nom du CFA ou du lycée.' },
        { label: 'Tes stages, même courts', desc: 'Une semaine chez un artisan compte. Indique le métier observé et ce que tu as fait.' },
        { label: 'Ta disponibilité et ta mobilité', desc: 'Précise si tu as le permis, un scooter, ou si tu peux te déplacer. C\'est souvent décisif.' },
        { label: 'Tes qualités concrètes', desc: 'Ponctuel, soigneux, endurant, à l\'aise avec la clientèle. Choisis ce qui correspond au métier.' },
        { label: 'Tes centres d\'intérêt liés au métier', desc: 'Si tu cuisines chez toi, bricoles, ou t\'occupes de tes petits frères et sœurs — dis-le.' },
      ],
    },
    hookExample: {
      title: 'Exemples de phrase d\'accroche pour un CV CAP',
      examples: [
        'Élève en CAP Cuisine, motivé et habitué à me lever tôt, je recherche un apprentissage en restaurant traditionnel pour apprendre le métier en conditions réelles.',
        'En CAP Accompagnant Éducatif Petite Enfance, patiente et à l\'écoute, je recherche un apprentissage en crèche ou en école maternelle.',
        'Élève en CAP Menuiserie, soigneux et attentif à la sécurité, je recherche un patron pour ma deuxième année d\'apprentissage.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser sur un CV CAP',
      items: [
        'Ponctualité et présence régulière',
        'Application et souci du travail bien fait',
        'Respect des consignes de sécurité et d\'hygiène',
        'Endurance physique selon le métier',
        'Contact client (commerce, coiffure, restauration)',
        'Mobilité : permis, deux-roues, transports',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV CAP',
      items: [
        { label: 'Faire un CV trop long', desc: 'Une page maximum, et même une demi-page suffit largement. L\'artisan qui te lit n\'a pas dix minutes.' },
        { label: 'Écrire « aucune expérience »', desc: 'Ne laisse jamais cette phrase. Parle de tes stages, de tes coups de main en famille, de ce que tu fabriques chez toi.' },
        { label: 'Oublier le téléphone', desc: 'Beaucoup d\'employeurs de CAP rappellent directement. Un numéro lisible et une messagerie qui fonctionne, c\'est essentiel.' },
        { label: 'Envoyer le CV uniquement par mail', desc: 'Dans l\'artisanat, se déplacer avec son CV en main marche souvent bien mieux qu\'un envoi numérique.' },
        { label: 'Négliger l\'orthographe', desc: 'Fais relire par un professeur ou un proche. Quelques fautes suffisent à donner une impression de négligence.' },
      ],
    },
    faq: [
      { q: 'À quel âge peut-on commencer un CAP en apprentissage ?', a: 'Dès 15 ans si tu as terminé la classe de 3ème, et jusqu\'à 29 ans révolus. Certains dispositifs vont au-delà pour les personnes en situation de handicap.' },
      { q: 'Comment trouver un patron pour un CAP ?', a: 'Le CFA t\'aide, mais la démarche directe reste la plus efficace : liste les entreprises de ta ville, passe les voir avec ton CV, tôt le matin ou en dehors des heures de rush.' },
      { q: 'Faut-il une lettre de motivation avec un CV de CAP ?', a: 'Une courte lettre, oui — quelques lignes honnêtes suffisent. L\'essentiel est de montrer que tu veux vraiment ce métier.' },
      { q: 'Que faire si je n\'ai jamais travaillé ?', a: 'Tu as forcément fait quelque chose : stage de 3ème, aide familiale, bénévolat, sport en club. Tout cela montre que tu tiens un engagement.' },
    ],
    related: ['cv-apprentissage', 'cv-bac-pro', 'cv-sans-experience', 'cv-stage-3eme'],
  },

  /* ── CV Apprentissage ───────────────────────────────────────── */
  {
    slug:        'cv-apprentissage',
    template:    'alternance',
    title:       'CV Apprentissage gratuit – Trouver un patron rapidement | PremierCV',
    description: 'Crée un CV d\'apprentissage efficace en quelques minutes. Modèle gratuit, conseils pour convaincre un employeur. PDF immédiat, sans inscription.',
    h1:          'CV Apprentissage — Le document qui décroche ton contrat',
    badge:       'Apprentissage • Contrat en entreprise',
    intro: [
      'En apprentissage, tu ne cherches pas seulement une école : tu cherches un employeur. Ton CV est le premier contact, et souvent le seul avant l\'entretien.',
      'Ce modèle met en avant ce qu\'un maître d\'apprentissage veut savoir : ce que tu prépares, quand tu es disponible, et pourquoi tu veux ce métier. Gratuit et téléchargeable en PDF.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV d\'apprentissage ?',
      intro: 'Un maître d\'apprentissage se pose trois questions : est-ce qu\'il tiendra ? est-ce qu\'il apprendra vite ? est-ce qu\'il sera là ?',
      items: [
        { label: 'Le diplôme préparé et le rythme', desc: 'Indique la formation et l\'alternance prévue : « 2 semaines en entreprise / 1 semaine en cours » par exemple.' },
        { label: 'Tes dates de disponibilité', desc: 'Date de début de contrat souhaitée et durée. C\'est une information pratique que le recruteur cherche tout de suite.' },
        { label: 'Tes expériences, même hors du métier', desc: 'Un job d\'été en restauration prouve que tu sais te lever et tenir un poste, même si tu vises la mécanique.' },
        { label: 'Ta mobilité', desc: 'Permis, véhicule, distance acceptable. Beaucoup de contrats se jouent là-dessus.' },
        { label: 'Ta motivation pour le métier précis', desc: 'Pas « je veux apprendre », mais pourquoi ce métier-là. Une phrase sincère vaut mieux qu\'un paragraphe générique.' },
      ],
    },
    hookExample: {
      title: 'Exemples de phrase d\'accroche pour un CV d\'apprentissage',
      examples: [
        'Futur apprenti en BTS Maintenance des Systèmes, disponible dès septembre en rythme 3 semaines / 1 semaine, permis B et véhicule, je recherche une entreprise dans un rayon de 40 km autour de Tours.',
        'Candidat en CAP Boulangerie en apprentissage, habitué aux horaires matinaux grâce à un job d\'été en boulangerie, je recherche un artisan pour me former au métier.',
        'Étudiante préparant un BTS Gestion de la PME en alternance, organisée et à l\'aise avec les outils bureautiques, je recherche une entreprise à partir de septembre.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser pour un apprentissage',
      items: [
        'Assiduité et respect des horaires',
        'Capacité à apprendre vite et à poser des questions',
        'Autonomie progressive sur les tâches confiées',
        'Mobilité (permis, véhicule, transports)',
        'Bases techniques déjà acquises en formation',
        'Sens du contact avec les collègues et les clients',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV d\'apprentissage',
      items: [
        { label: 'Ne pas préciser le rythme d\'alternance', desc: 'L\'employeur doit pouvoir organiser son planning. Sans cette information, ton CV part en bas de la pile.' },
        { label: 'Attendre la rentrée pour chercher', desc: 'Les contrats se signent souvent entre mars et juin. Commence tôt, quitte à relancer.' },
        { label: 'Envoyer le même CV partout', desc: 'Adapte au moins la phrase d\'accroche au métier et à l\'entreprise visée.' },
        { label: 'Oublier les aides à l\'embauche', desc: 'Beaucoup de petites entreprises ignorent les aides existantes. Le mentionner en entretien peut débloquer une hésitation.' },
        { label: 'Rester injoignable', desc: 'Réponds vite aux appels et aux mails. Un employeur qui n\'arrive pas à te joindre passe au candidat suivant.' },
      ],
    },
    faq: [
      { q: 'Quelle différence entre apprentissage et alternance ?', a: 'L\'alternance regroupe deux contrats : l\'apprentissage (plutôt initial, jusqu\'à 29 ans) et la professionnalisation (plutôt en reconversion). Le CV se construit de la même façon dans les deux cas.' },
      { q: 'Combien de CV faut-il envoyer ?', a: 'Compte plusieurs dizaines de candidatures. Ce n\'est pas un échec personnel : beaucoup d\'entreprises n\'ont simplement pas de tuteur disponible cette année-là.' },
      { q: 'Faut-il mentionner qu\'on n\'a pas encore d\'école ?', a: 'Si tu n\'es pas encore inscrit, dis-le clairement en entretien. Beaucoup de CFA acceptent l\'inscription une fois le contrat signé.' },
      { q: 'Un apprenti est-il payé ?', a: 'Oui, avec un pourcentage du SMIC qui dépend de ton âge et de ton année de contrat. Inutile de l\'indiquer sur le CV, c\'est un sujet d\'entretien.' },
    ],
    related: ['cv-alternance', 'cv-cap', 'cv-bac-pro', 'cv-bts'],
  },

  /* ── CV Stage de Seconde ────────────────────────────────────── */
  {
    slug:        'cv-stage-seconde',
    template:    'lyceePro',
    title:       'CV stage de seconde gratuit – Modèle pour le stage d\'observation | PremierCV',
    description: 'Modèle de CV pour le stage de seconde, gratuit et simple. Conseils pour un premier CV sans expérience. Téléchargement PDF, sans inscription.',
    h1:          'CV stage de seconde — Ton premier vrai CV',
    badge:       'Seconde • Stage d\'observation',
    intro: [
      'Depuis la réforme, les élèves de seconde générale et technologique effectuent un stage d\'observation de deux semaines en juin. Pour beaucoup, c\'est l\'occasion d\'écrire un premier CV.',
      'Bonne nouvelle : personne n\'attend d\'expérience professionnelle d\'un élève de 15 ans. Ce qu\'on regarde, c\'est le soin, la clarté et la curiosité.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV de stage de seconde ?',
      intro: 'Tu n\'as pas encore de parcours ? Ce n\'est pas grave — voici de quoi remplir une page honnêtement.',
      items: [
        { label: 'Tes coordonnées et celles de ton lycée', desc: 'Prénom, nom, ville, téléphone, email sérieux. Ajoute le nom de ton lycée et ta classe.' },
        { label: 'Tes enseignements et options', desc: 'Langues, options (SES, sciences numériques, latin…), et les matières où tu réussis le mieux.' },
        { label: 'Ton stage de 3ème', desc: 'Si tu en as fait un, c\'est une expérience. Indique la structure et ce que tu y as observé.' },
        { label: 'Tes activités hors du lycée', desc: 'Sport en club, musique, théâtre, scoutisme, bénévolat, délégué de classe. Cela montre qui tu es.' },
        { label: 'Ce que tu veux découvrir', desc: 'Une phrase sur le secteur qui t\'intéresse et pourquoi. Les structures apprécient les demandes ciblées.' },
      ],
    },
    hookExample: {
      title: 'Exemples de phrase d\'accroche pour un stage de seconde',
      examples: [
        'Élève de Seconde générale intéressée par les métiers du droit, je recherche un stage d\'observation de deux semaines en juin dans un cabinet d\'avocats ou une étude notariale.',
        'Élève de Seconde passionné d\'informatique et de jeux vidéo, je souhaite découvrir le quotidien d\'une équipe de développement lors de mon stage d\'observation.',
        'Élève de Seconde avec option Sciences de l\'Ingénieur, curieuse et ponctuelle, je recherche un stage d\'observation en bureau d\'études ou en atelier de production.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser en seconde',
      items: [
        'Curiosité et envie d\'apprendre',
        'Ponctualité et respect des consignes',
        'Bases informatiques (traitement de texte, tableur, présentation)',
        'Langues étrangères avec un niveau honnête',
        'Travail en groupe (projets scolaires, sport collectif)',
        'Prise de notes et capacité à rendre compte',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter pour un CV de stage de seconde',
      items: [
        { label: 'Inventer des expériences', desc: 'À 15 ans, personne n\'attend un parcours. Un CV honnête est bien plus convaincant qu\'un CV gonflé.' },
        { label: 'Utiliser une adresse email fantaisiste', desc: 'Crée une adresse au format prenom.nom. C\'est la première chose que voit le destinataire.' },
        { label: 'S\'y prendre en dernière minute', desc: 'Les places partent vite. Commence tes démarches plusieurs mois avant juin.' },
        { label: 'Envoyer un CV sans message', desc: 'Un court mail expliquant qui tu es et ce que tu cherches double tes chances de réponse.' },
        { label: 'Oublier de faire relire', desc: 'Un professeur principal ou un parent repérera en deux minutes ce que tu ne vois plus.' },
      ],
    },
    faq: [
      { q: 'Le stage de seconde est-il obligatoire ?', a: 'Oui, une séquence d\'observation de deux semaines est prévue en fin d\'année de seconde générale et technologique. Renseigne-toi auprès de ton lycée pour les dates exactes.' },
      { q: 'Comment trouver un stage d\'observation ?', a: 'Commence par ton entourage : famille, voisins, parents d\'amis, commerçants du quartier. C\'est ainsi que la majorité des stages se trouvent à cet âge.' },
      { q: 'Faut-il une convention de stage ?', a: 'Oui, elle est fournie par ton lycée et doit être signée avant le début du stage par l\'établissement, la structure d\'accueil et tes représentants légaux.' },
      { q: 'Peut-on être payé pendant un stage de seconde ?', a: 'Non, un stage d\'observation de deux semaines n\'est pas rémunéré. Certaines structures proposent parfois le remboursement des transports ou les repas.' },
    ],
    related: ['cv-stage-3eme', 'cv-lyceen', 'cv-sans-experience', 'cv-parcoursup'],
  },

  /* ── CV Baby-sitting ────────────────────────────────────────── */
  {
    slug:        'cv-baby-sitting',
    template:    'jobEtudiant',
    title:       'CV baby-sitting gratuit – Modèle pour garder des enfants | PremierCV',
    description: 'Crée ton CV de baby-sitter en quelques minutes. Modèle gratuit, conseils pour rassurer les parents. PDF immédiat, sans inscription.',
    h1:          'CV baby-sitting — Rassurer les parents en une page',
    badge:       'Baby-sitting • Garde d\'enfants',
    intro: [
      'Pour un baby-sitting, tes futurs employeurs sont des parents. Ils ne cherchent pas un profil brillant : ils cherchent quelqu\'un à qui confier ce qu\'ils ont de plus précieux.',
      'Ton CV doit donc répondre à une seule question : peut-on te faire confiance ? Ce modèle gratuit est construit autour de ça.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV de baby-sitter ?',
      intro: 'La confiance se construit avec des éléments concrets et vérifiables :',
      items: [
        { label: 'Ton expérience avec les enfants', desc: 'Garde de tes frères et sœurs, cousins, voisins, animation, colonie. Précise les âges des enfants gardés.' },
        { label: 'Tes diplômes utiles', desc: 'PSC1, BAFA, brevet de secourisme, formation petite enfance. Ce sont des arguments décisifs.' },
        { label: 'Tes disponibilités précises', desc: 'Soirs de semaine, mercredis, week-ends, vacances. Les parents cherchent une compatibilité d\'emploi du temps avant tout.' },
        { label: 'Ta capacité à aider aux devoirs', desc: 'Si tu peux accompagner un enfant en primaire ou au collège, c\'est un vrai plus qui justifie un meilleur tarif.' },
        { label: 'Tes références', desc: 'Une famille prête à témoigner vaut mieux que dix lignes d\'auto-description. Demande l\'autorisation avant de donner un contact.' },
      ],
    },
    hookExample: {
      title: 'Exemples de phrase d\'accroche pour un CV de baby-sitting',
      examples: [
        'Étudiante en Licence de Lettres, titulaire du PSC1 et habituée à garder mes deux petits frères, je propose des gardes en soirée et le mercredi après-midi, avec aide aux devoirs.',
        'Lycéen en Terminale, ancien animateur en centre de loisirs (BAFA en cours), je cherche des baby-sittings réguliers les week-ends dans le quartier de la Croix-Rousse.',
        'Étudiante en école d\'infirmière, calme et organisée, je propose des gardes d\'enfants de 3 à 10 ans en semaine après 18 h.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser pour du baby-sitting',
      items: [
        'Gestes de premiers secours (PSC1)',
        'Patience et calme en toutes circonstances',
        'Aide aux devoirs (précise les niveaux)',
        'Préparation des repas et respect des routines',
        'Activités et jeux adaptés à l\'âge',
        'Ponctualité et fiabilité absolues',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV de baby-sitting',
      items: [
        { label: 'Rester vague sur l\'expérience', desc: '« J\'aime les enfants » ne rassure personne. « Garde régulière de deux enfants de 4 et 7 ans depuis deux ans » rassure immédiatement.' },
        { label: 'Ne pas indiquer ses disponibilités', desc: 'C\'est le premier critère de tri des parents. Sois précis sur les créneaux et la régularité.' },
        { label: 'Oublier les diplômes de secourisme', desc: 'Le PSC1 se passe en une journée et change complètement la perception de ta candidature.' },
        { label: 'Donner une référence sans prévenir', desc: 'Demande toujours l\'accord de la famille avant de communiquer son numéro.' },
        { label: 'Négliger la photo', desc: 'Ici, une photo sobre et souriante aide vraiment : les parents veulent mettre un visage sur un nom.' },
      ],
    },
    faq: [
      { q: 'Quel âge faut-il pour faire du baby-sitting ?', a: 'À partir de 16 ans avec autorisation parentale pour un emploi déclaré. En pratique, beaucoup de gardes ponctuelles se font dès 16-17 ans dans le cercle familial élargi.' },
      { q: 'Faut-il le BAFA pour garder des enfants ?', a: 'Non, ce n\'est pas obligatoire pour du baby-sitting à domicile. Mais il rassure, tout comme le PSC1 qui est plus rapide à obtenir.' },
      { q: 'Comment fixer son tarif ?', a: 'Les tarifs varient selon la ville, le nombre d\'enfants et les horaires. Renseigne-toi sur les pratiques locales et utilise le CESU, qui simplifie la déclaration pour les parents.' },
      { q: 'Faut-il mettre une photo sur un CV de baby-sitting ?', a: 'C\'est l\'un des rares cas où elle est vraiment utile. Choisis une photo sobre, souriante et récente.' },
    ],
    related: ['cv-job-etudiant', 'cv-animateur-bafa', 'cv-job-ete', 'cv-lyceen'],
  },

  /* ── CV Restauration ────────────────────────────────────────── */
  {
    slug:        'cv-restauration',
    template:    'jobEtudiant',
    title:       'CV restauration gratuit – Serveur, commis, fast-food | PremierCV',
    description: 'Crée ton CV pour la restauration en quelques minutes. Modèle gratuit pour serveur, commis ou équipier de fast-food. PDF sans inscription.',
    h1:          'CV restauration — Serveur, commis, équipier de fast-food',
    badge:       'Restauration • Service',
    intro: [
      'La restauration recrute toute l\'année, et souvent sans exiger d\'expérience. C\'est l\'un des secteurs les plus accessibles pour un premier emploi ou un job étudiant.',
      'En revanche, les recruteurs vont vite. Ton CV doit tenir sur une page et montrer immédiatement que tu es disponible, endurant et à l\'aise avec les clients.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV de restauration ?',
      intro: 'Un responsable de salle ou un manager de fast-food regarde toujours les mêmes points :',
      items: [
        { label: 'Tes disponibilités réelles', desc: 'Soirs, week-ends, jours fériés, coupures. Sois honnête : un planning annoncé faux se voit dès la première semaine.' },
        { label: 'Ton expérience du rythme', desc: 'Même sans restauration, un job en grande surface ou en événementiel montre que tu tiens le rythme et la station debout.' },
        { label: 'Tes notions d\'hygiène', desc: 'HACCP, formation hygiène, expérience en cuisine collective. Ce sont des mots que les recruteurs cherchent.' },
        { label: 'Tes langues', desc: 'En zone touristique, parler anglais ou espagnol peut faire toute la différence sur ta candidature.' },
        { label: 'Ta mobilité en soirée', desc: 'Les services finissent tard. Préciser que tu as un véhicule ou que tu habites à proximité est un vrai argument.' },
      ],
    },
    hookExample: {
      title: 'Exemples de phrase d\'accroche pour un CV en restauration',
      examples: [
        'Étudiant disponible tous les soirs et le week-end, déjà habitué au rythme du service grâce à deux saisons en brasserie, je recherche un poste de serveur à temps partiel.',
        'Titulaire d\'un CAP Cuisine et formé aux normes HACCP, je recherche un poste de commis en restauration traditionnelle, disponible immédiatement.',
        'Lycéenne souriante et dynamique, à l\'aise avec la clientèle, je recherche un poste d\'équipière en restauration rapide les week-ends et pendant les vacances.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser en restauration',
      items: [
        'Résistance au rythme et au travail debout',
        'Sens du contact et gestion des clients pressés',
        'Respect des normes d\'hygiène (HACCP)',
        'Encaissement et rendu de monnaie',
        'Travail en équipe sous pression',
        'Langues étrangères en zone touristique',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV de restauration',
      items: [
        { label: 'Surestimer ses disponibilités', desc: 'Annoncer « totalement disponible » puis refuser les samedis soir grille ta réputation dans un secteur où tout le monde se connaît.' },
        { label: 'Faire un CV de deux pages', desc: 'Un manager lit ton CV entre deux services. Une page, structurée, avec les infos essentielles en haut.' },
        { label: 'Oublier de préciser le type de poste', desc: 'Salle, cuisine, plonge, bar, livraison : dis ce que tu cherches, quitte à être ouvert à plusieurs.' },
        { label: 'Ne pas se déplacer', desc: 'Dans ce secteur, déposer son CV en main propre en dehors des heures de service reste la méthode la plus efficace.' },
        { label: 'Négliger la présentation', desc: 'Un CV soigné suggère un service soigné. C\'est une projection que font les recruteurs, même inconsciemment.' },
      ],
    },
    faq: [
      { q: 'Faut-il de l\'expérience pour travailler en restauration ?', a: 'Non, beaucoup d\'établissements forment sur place, surtout en restauration rapide. La motivation et la disponibilité comptent souvent davantage.' },
      { q: 'Quel âge minimum pour travailler en restaurant ?', a: '16 ans avec autorisation parentale pour la plupart des postes. Le service d\'alcool au bar et le travail de nuit sont réservés aux majeurs.' },
      { q: 'Combien de temps dure une période d\'essai ?', a: 'Elle dépend du contrat. Pour un CDD court, elle est proportionnelle à la durée. Ton employeur doit te l\'indiquer par écrit.' },
      { q: 'Comment postuler dans un restaurant ?', a: 'Passe entre 15 h et 18 h, en dehors du coup de feu, et demande le responsable. Un CV papier en main propre a beaucoup plus d\'impact qu\'un mail.' },
    ],
    related: ['cv-job-etudiant', 'cv-job-ete', 'cv-vente', 'cv-cap'],
  },

  /* ── CV Vente ───────────────────────────────────────────────── */
  {
    slug:        'cv-vente',
    template:    'premierEmploi',
    title:       'CV vente et commerce gratuit – Vendeur, caissier, conseiller | PremierCV',
    description: 'Modèle de CV vente gratuit pour vendeur, caissier ou conseiller client. Conseils et exemples concrets. Téléchargement PDF sans inscription.',
    h1:          'CV vente — Vendeur, caissier, conseiller client',
    badge:       'Vente • Commerce',
    intro: [
      'Le commerce est l\'un des premiers employeurs de France, et l\'un des plus ouverts aux profils débutants. Un CV bien construit peut suffire à décrocher un entretien en quelques jours.',
      'La particularité de la vente : les recruteurs aiment les chiffres. Ce modèle t\'aide à transformer tes expériences en résultats concrets.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV de vente ?',
      intro: 'Un responsable de magasin cherche quelqu\'un qui sait accueillir, conseiller et conclure :',
      items: [
        { label: 'Tes résultats chiffrés', desc: 'Objectifs atteints, panier moyen, nombre de cartes de fidélité signées. Même approximatif, un chiffre marque les esprits.' },
        { label: 'Les enseignes et les rayons', desc: 'Le type de produit compte : prêt-à-porter, alimentaire, high-tech, bricolage. Précise-le.' },
        { label: 'Tes tâches réelles', desc: 'Encaissement, mise en rayon, réassort, inventaire, gestion des retours, ouverture ou fermeture du magasin.' },
        { label: 'Ta disponibilité', desc: 'Samedis, périodes de soldes, fêtes de fin d\'année. C\'est précisément là que les enseignes recrutent.' },
        { label: 'Ton sens du service', desc: 'Une anecdote de client difficile bien gérée vaut mieux qu\'une liste d\'adjectifs.' },
      ],
    },
    hookExample: {
      title: 'Exemples de phrase d\'accroche pour un CV de vente',
      examples: [
        'Vendeuse formée en BTS MCO, ayant atteint 110 % des objectifs lors de ma dernière saison en prêt-à-porter, je recherche un poste de conseillère de vente en CDI.',
        'Étudiant disponible les week-ends et pendant les vacances, expérimenté en caisse et en réassort, je recherche un poste d\'employé polyvalent en grande surface.',
        'Titulaire d\'un Bac Pro Métiers du Commerce et de la Vente, à l\'aise avec le conseil client et l\'encaissement, je recherche un premier poste en magasin spécialisé.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser sur un CV de vente',
      items: [
        'Accueil et conseil client',
        'Encaissement et gestion de caisse',
        'Mise en rayon, réassort et facing',
        'Techniques de vente additionnelle',
        'Gestion des stocks et inventaires',
        'Tenue face à un client mécontent',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV de vente',
      items: [
        { label: 'Rester sur des généralités', desc: '« Bon relationnel » ne dit rien. « Signature de 40 cartes de fidélité en un mois » dit tout.' },
        { label: 'Oublier le type de clientèle', desc: 'Vendre du luxe et vendre du bricolage ne demandent pas les mêmes réflexes. Précise ton contexte.' },
        { label: 'Postuler hors saison', desc: 'Les enseignes recrutent avant les soldes, avant Noël et avant l\'été. Anticipe de plusieurs semaines.' },
        { label: 'Négliger l\'orthographe', desc: 'En vente, tu représentes l\'image du magasin. Un CV avec des fautes est éliminatoire chez beaucoup de recruteurs.' },
        { label: 'Cacher ses expériences courtes', desc: 'Un CDD de deux semaines en période de fêtes reste une expérience valable. Mentionne-le.' },
      ],
    },
    faq: [
      { q: 'Faut-il un diplôme pour travailler dans la vente ?', a: 'Non, beaucoup de postes sont accessibles sans diplôme, surtout en grande distribution. Un CAP, Bac Pro ou BTS commercial ouvre en revanche les postes à responsabilité plus rapidement.' },
      { q: 'Comment chiffrer ses résultats sans les connaître ?', a: 'Utilise des ordres de grandeur honnêtes : « environ 80 clients par jour », « équipe de 6 personnes ». Ne gonfle rien, tu pourrais avoir à en parler en entretien.' },
      { q: 'Quand postuler pour un job en magasin ?', a: 'Les recrutements saisonniers démarrent souvent 4 à 6 semaines avant la période concernée : octobre pour Noël, mai pour l\'été.' },
      { q: 'Quel modèle de CV pour la vente ?', a: '« Premier Emploi » ou « Moderne » conviennent bien : sobres, lisibles, avec assez de place pour détailler tes résultats.' },
    ],
    related: ['cv-job-etudiant', 'cv-restauration', 'cv-premier-emploi', 'cv-bts'],
  },

  /* ── CV Animateur / BAFA ────────────────────────────────────── */
  {
    slug:        'cv-animateur-bafa',
    template:    'jobEtudiant',
    title:       'CV animateur BAFA gratuit – Centre de loisirs et colonies | PremierCV',
    description: 'Crée ton CV d\'animateur BAFA gratuitement. Modèle adapté aux centres de loisirs, colonies et séjours. Téléchargement PDF sans inscription.',
    h1:          'CV animateur — Centres de loisirs, colonies et séjours',
    badge:       'Animation • BAFA',
    intro: [
      'L\'animation est souvent le premier vrai emploi des jeunes : encadrer un groupe d\'enfants, gérer une journée, assumer des responsabilités réelles. Les organisateurs recrutent beaucoup, mais tôt.',
      'Ce modèle de CV animateur met en avant ce qui compte pour un directeur de séjour : ton BAFA, tes tranches d\'âge, tes spécialités et tes dates.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV d\'animateur ?',
      intro: 'Un directeur de centre construit son équipe comme un puzzle : il cherche des profils complémentaires.',
      items: [
        { label: 'Ton statut BAFA exact', desc: 'Stagiaire, en cours de formation, ou diplômé. Précise la date de ta session d\'approfondissement si elle est prévue.' },
        { label: 'Les tranches d\'âge encadrées', desc: '3-6 ans, 6-11 ans, ados : ce ne sont pas les mêmes compétences. Sois précis.' },
        { label: 'Tes spécialités d\'animation', desc: 'Grands jeux, activités manuelles, sport, musique, théâtre, veillées, nature. C\'est ce qui te rend utile à l\'équipe.' },
        { label: 'Tes brevets et qualifications', desc: 'PSC1, surveillant de baignade, permis B, BAFD en cours. Ils élargissent tes possibilités de recrutement.' },
        { label: 'Tes disponibilités par période', desc: 'Petites vacances, juillet, août, mercredis. Les plannings se bouclent des mois à l\'avance.' },
      ],
    },
    hookExample: {
      title: 'Exemples de phrase d\'accroche pour un CV d\'animateur',
      examples: [
        'Animatrice BAFA diplômée, deux étés en centre de loisirs auprès des 6-11 ans, spécialisée en activités manuelles et grands jeux, disponible tout le mois de juillet.',
        'Animateur BAFA stagiaire, titulaire du PSC1 et joueur de basket en club, je recherche un séjour ado en juillet pour valider ma formation.',
        'Étudiante en STAPS, BAFA et surveillante de baignade, je recherche un poste d\'animatrice sportive en colonie sur juillet et août.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser sur un CV d\'animateur',
      items: [
        'Encadrement d\'un groupe et gestion des conflits',
        'Conception et animation d\'activités',
        'Sécurité physique et affective des enfants',
        'Travail en équipe et vie collective',
        'Qualifications complémentaires (PSC1, baignade, permis)',
        'Capacité à tenir un rythme de séjour intense',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV d\'animateur',
      items: [
        { label: 'Candidater en juin', desc: 'Les équipes d\'été se constituent entre janvier et avril. En juin, il ne reste que les désistements.' },
        { label: 'Ne pas préciser son statut BAFA', desc: 'Stagiaire et diplômé n\'occupent pas la même place dans les quotas d\'encadrement. Le directeur a besoin de le savoir.' },
        { label: 'Rester flou sur les âges', desc: 'Un animateur à l\'aise avec les tout-petits ne se recrute pas comme un animateur d\'ados.' },
        { label: 'Oublier ses spécialités', desc: 'Savoir jouer de la guitare, faire du canoë ou monter un spectacle sont des atouts très concrets en séjour.' },
        { label: 'Négliger les petites vacances', desc: 'Les centres de loisirs recrutent aussi en février, avril et à la Toussaint. C\'est une bonne façon de se faire connaître.' },
      ],
    },
    faq: [
      { q: 'Peut-on travailler en animation sans le BAFA ?', a: 'Oui, la réglementation autorise une part d\'animateurs non qualifiés dans l\'équipe, mais les places sont limitées. Le BAFA reste le sésame.' },
      { q: 'Quel âge pour passer le BAFA ?', a: '17 ans révolus au premier jour de la session de formation générale. Le cursus complet doit être terminé en 30 mois.' },
      { q: 'Comment trouver un stage pratique BAFA ?', a: 'Contacte les mairies, les centres sociaux et les grandes fédérations d\'éducation populaire de ta région. Envoie ton CV dès janvier pour l\'été.' },
      { q: 'L\'animation est-elle bien payée ?', a: 'Les séjours fonctionnent souvent au Contrat d\'Engagement Éducatif, avec une rémunération forfaitaire journalière. Ce n\'est pas un métier qu\'on fait pour le salaire, mais l\'expérience acquise est très valorisée ensuite.' },
    ],
    related: ['cv-job-ete', 'cv-baby-sitting', 'cv-job-etudiant', 'cv-service-civique'],
  },

  /* ── CV Intérim ─────────────────────────────────────────────── */
  {
    slug:        'cv-interim',
    template:    'premierEmploi',
    title:       'CV intérim gratuit – Modèle pour agence de travail temporaire | PremierCV',
    description: 'Modèle de CV intérim gratuit, conçu pour les agences de travail temporaire. Conseils pour être appelé rapidement. PDF sans inscription.',
    h1:          'CV intérim — Être rappelé par les agences',
    badge:       'Intérim • Travail temporaire',
    intro: [
      'En intérim, ton CV n\'est pas lu par un employeur mais par un chargé de recrutement qui gère des dizaines de missions urgentes. Sa question est simple : est-ce que je peux placer cette personne demain ?',
      'Un CV d\'intérim efficace est donc factuel, à jour et scannable en quinze secondes. Ce modèle gratuit est fait pour ça.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV pour l\'intérim ?',
      intro: 'Les agences trient sur des critères très concrets, presque mécaniques :',
      items: [
        { label: 'Tes habilitations et CACES', desc: 'CACES, habilitations électriques, permis, AIPR, formations sécurité. Mets-les en évidence, avec les dates de validité.' },
        { label: 'Ta disponibilité immédiate', desc: 'Si tu peux commencer demain, écris-le. C\'est souvent le critère numéro un pour une mission urgente.' },
        { label: 'Ta mobilité en kilomètres', desc: 'Indique un rayon précis et si tu as un véhicule. Beaucoup de missions sont en zone industrielle mal desservie.' },
        { label: 'Tes secteurs acceptés', desc: 'Logistique, industrie, BTP, agroalimentaire, nettoyage. Plus tu es ouvert, plus tu es appelé.' },
        { label: 'Tes missions précédentes', desc: 'Même très courtes. Une mission d\'une semaine bien décrite prouve que tu connais les codes du terrain.' },
      ],
    },
    hookExample: {
      title: 'Exemples de phrase d\'accroche pour un CV d\'intérim',
      examples: [
        'Disponible immédiatement, titulaire des CACES 1-3-5 et véhiculé, je recherche des missions en logistique dans un rayon de 30 km autour de Lille.',
        'Étudiant disponible les week-ends et pendant les vacances universitaires, expérimenté en manutention et préparation de commandes, je recherche des missions ponctuelles.',
        'Ouvrier polyvalent avec habilitation électrique B0 et PSC1, mobile et disponible en horaires postés, je recherche des missions en industrie.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser pour l\'intérim',
      items: [
        'CACES et habilitations à jour',
        'Disponibilité immédiate et flexibilité horaire',
        'Travail en équipe et en horaires postés (2×8, 3×8)',
        'Port de charges et cadence soutenue',
        'Respect strict des consignes de sécurité',
        'Autonomie dans un environnement nouveau',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV d\'intérim',
      items: [
        { label: 'Cacher les missions courtes', desc: 'En intérim, l\'enchaînement de missions courtes est normal. C\'est la preuve que tu es employable, pas un défaut.' },
        { label: 'Oublier les dates de validité', desc: 'Un CACES expiré ne compte pas. Indique l\'année d\'obtention ou la date limite.' },
        { label: 'Ne s\'inscrire que dans une agence', desc: 'Inscris-toi dans plusieurs agences de ta zone. Les missions ne circulent pas entre elles.' },
        { label: 'Rester injoignable', desc: 'Les missions se pourvoient en quelques heures. Un téléphone allumé et une réponse rapide changent tout.' },
        { label: 'Être flou sur la mobilité', desc: '« Mobile » ne veut rien dire. « Véhiculé, jusqu\'à 40 km » permet au recruteur de te positionner tout de suite.' },
      ],
    },
    faq: [
      { q: 'Faut-il un CV pour s\'inscrire en agence d\'intérim ?', a: 'Oui, il est demandé dès l\'inscription et sert de base à ton dossier. Il sera consulté à chaque fois qu\'une mission correspond à ton profil.' },
      { q: 'Peut-on faire de l\'intérim en étant étudiant ?', a: 'Oui, c\'est même très courant. Précise clairement tes créneaux de disponibilité pour éviter les propositions inadaptées.' },
      { q: 'À quel âge peut-on travailler en intérim ?', a: '18 ans pour la plupart des missions. Dès 16 ans avec autorisation parentale, mais avec des restrictions importantes sur les travaux dangereux.' },
      { q: 'Comment être rappelé plus souvent ?', a: 'Passe physiquement en agence, mets à jour ta disponibilité régulièrement, et accepte quelques missions courtes au début : la fiabilité se remarque vite.' },
    ],
    related: ['cv-premier-emploi', 'cv-sans-experience', 'cv-vente', 'cv-job-etudiant'],
  },

  /* ── CV Service Civique ─────────────────────────────────────── */
  {
    slug:        'cv-service-civique',
    template:    'premierEmploi',
    title:       'CV service civique gratuit – Modèle pour une mission d\'engagement | PremierCV',
    description: 'Crée ton CV de service civique gratuitement. Modèle et conseils pour candidater à une mission d\'engagement. PDF immédiat, sans inscription.',
    h1:          'CV service civique — Candidater à une mission d\'engagement',
    badge:       'Service civique • 16-25 ans',
    intro: [
      'Le service civique est l\'un des rares dispositifs où aucun diplôme n\'est exigé : seule la motivation compte officiellement. Mais avec des milliers de candidats, un CV clair reste ce qui te distingue.',
      'Ce modèle t\'aide à présenter ton parcours autrement : par tes engagements, tes centres d\'intérêt et ce que tu veux apporter à la structure.',
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV de service civique ?',
      intro: 'Les structures d\'accueil cherchent des personnes fiables et sincèrement intéressées par leur cause :',
      items: [
        { label: 'Tes engagements passés', desc: 'Bénévolat, associations, délégué de classe, aide aux devoirs, collectes. C\'est le cœur de ta candidature.' },
        { label: 'Ton lien avec la cause', desc: 'Environnement, sport, culture, solidarité, éducation. Explique pourquoi ce domaine te touche personnellement.' },
        { label: 'Tes disponibilités', desc: 'Durée souhaitée (6 à 12 mois) et date de démarrage. Les missions ont des calendriers précis.' },
        { label: 'Tes compétences pratiques', desc: 'Réseaux sociaux, bureautique, animation, langues, permis. Les petites structures manquent souvent de ces savoir-faire.' },
        { label: 'Ton projet d\'après', desc: 'Le service civique est aussi une étape d\'orientation. Dire où tu veux aller ensuite est apprécié, pas pénalisant.' },
      ],
    },
    hookExample: {
      title: 'Exemples de phrase d\'accroche pour un service civique',
      examples: [
        'Bénévole depuis deux ans dans une association de distribution alimentaire, je souhaite m\'engager huit mois en service civique sur une mission de lutte contre la précarité.',
        'Passionnée d\'environnement et animatrice d\'un club nature au lycée, je recherche une mission de sensibilisation au tri et à la biodiversité auprès des scolaires.',
        'Jeune diplômé en pause avant mes études, à l\'aise avec les réseaux sociaux et le contact du public, je recherche une mission d\'accompagnement dans une structure culturelle.',
      ],
    },
    skills: {
      title: 'Compétences à valoriser pour un service civique',
      items: [
        'Engagement associatif et bénévolat',
        'Contact avec le public et écoute',
        'Animation d\'ateliers ou de groupes',
        'Communication et réseaux sociaux',
        'Autonomie et prise d\'initiative',
        'Travail en petite équipe',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV de service civique',
      items: [
        { label: 'Le traiter comme un CV d\'emploi classique', desc: 'Ici, tes engagements et tes valeurs pèsent plus lourd que ton parcours scolaire. Structure ton CV en conséquence.' },
        { label: 'Postuler sans lire la mission', desc: 'Les structures repèrent immédiatement une candidature générique. Reprends leurs mots, montre que tu as lu.' },
        { label: 'Minimiser le bénévolat', desc: 'Deux heures par semaine dans une association, c\'est un engagement réel. Indique la durée et le rôle exact.' },
        { label: 'Oublier la mobilité', desc: 'Beaucoup de missions sont en zone rurale. Préciser que tu es véhiculé ou logé à proximité aide beaucoup.' },
        { label: 'Ne pas expliquer ses périodes creuses', desc: 'Une année sans étude ni emploi n\'est pas un problème si tu l\'expliques simplement et honnêtement.' },
      ],
    },
    faq: [
      { q: 'Qui peut faire un service civique ?', a: 'Toute personne de 16 à 25 ans, et jusqu\'à 30 ans en situation de handicap. Aucun diplôme ni expérience n\'est exigé — c\'est un principe fondateur du dispositif.' },
      { q: 'Le service civique est-il rémunéré ?', a: 'Tu perçois une indemnité mensuelle versée par l\'État, complétée par la structure d\'accueil. Ce n\'est pas un salaire mais une indemnité d\'engagement.' },
      { q: 'Le service civique compte-t-il sur un CV ?', a: 'Oui, beaucoup. C\'est une expérience de 6 à 12 mois avec des responsabilités réelles, et les recruteurs la considèrent comme une vraie première expérience.' },
      { q: 'Où trouver les missions ?', a: 'Sur le site officiel service-civique.gouv.fr, qui centralise toutes les offres agréées par domaine et par département.' },
    ],
    related: ['cv-sans-experience', 'cv-animateur-bafa', 'cv-premier-emploi', 'cv-etudiant'],
  },

  /* ── Modèle CV STMG ───────────────────────────────────────────
     Seul slug en /modele-cv-* : c'est le seul sujet de la série qui
     n'avait pas déjà sa page. Les six autres redirigent en 301 vers
     leur page /cv-* existante (voir vercel.json).
  ──────────────────────────────────────────────────────────────── */
  {
    slug:        'modele-cv-stmg',
    template:    'stmg',
    title:       'Modèle CV STMG gratuit – Exemple pour lycéen en filière STMG | PremierCV',
    description: "Modèle de CV STMG gratuit à remplir en ligne. Exemple, conseils et rubriques adaptés à la filière Sciences et Technologies du Management et de la Gestion. PDF immédiat, sans inscription.",
    h1:          'Modèle de CV STMG — Valoriser sa filière gestion et management',
    badge:       'STMG • Première et Terminale',
    intro: [
      "La filière STMG — Sciences et Technologies du Management et de la Gestion — forme chaque année des dizaines de milliers de lycéens aux métiers de la gestion, du commerce, de la communication et des ressources humaines. Pourtant, au moment de rédiger un CV, beaucoup d'élèves ne savent pas quoi en dire et se contentent d'écrire « Terminale STMG » sur une ligne.",
      "C'est dommage, parce que cette filière t'apprend des choses très concrètes qu'un recruteur comprend immédiatement : lire un compte de résultat, construire un budget prévisionnel, bâtir un plan de communication, utiliser un tableur sérieusement. Ce sont des compétences professionnelles, pas des matières scolaires, et elles méritent d'apparaître comme telles.",
      "Ce modèle de CV STMG est gratuit, se remplit en quelques minutes et se télécharge en PDF sans créer de compte. Il est pensé pour trois situations : trouver un stage, décrocher un job étudiant ou une alternance, et accompagner un dossier Parcoursup vers un BTS ou un BUT.",
    ],
    whatToInclude: {
      title: 'Que mettre dans un CV STMG ?',
      intro: "Le réflexe à avoir : traduire chaque élément de ta scolarité en compétence utilisable par une entreprise. Voici les rubriques qui comptent vraiment.",
      items: [
        { label: 'Ta spécialité de Terminale', desc: "STMG se décline en quatre enseignements spécifiques : Gestion et Finance, Mercatique, Ressources Humaines et Communication, et Systèmes d'Information de Gestion. Écris le tien en toutes lettres : c'est lui qui dit à un recruteur si ton profil colle au poste." },
        { label: 'Ton projet de spécialité', desc: "L'étude de gestion de Première et le projet de Terminale sont de vrais travaux, souvent menés en groupe, sur une organisation réelle. Indique le sujet, ta part du travail et ce que tu en as tiré. C'est souvent la ligne la plus intéressante du CV d'un lycéen." },
        { label: 'Tes outils de gestion', desc: "Tableur (formules, tableaux croisés dynamiques, graphiques), logiciel de comptabilité, PGI, outils de création visuelle comme Canva, suite collaborative. Nomme les logiciels plutôt que d'écrire « informatique »." },
        { label: 'Tes stages et petits boulots', desc: "Stage de seconde, job d'été, vente sur un marché, baby-sitting, aide dans l'entreprise familiale. Dans les métiers du commerce et de la gestion, toute expérience de contact client ou de manipulation d'argent compte." },
        { label: 'Tes engagements au lycée', desc: "Délégué de classe, membre du conseil de vie lycéenne, trésorier d'une association sportive, participation à une mini-entreprise ou à un concours comme les Olympiades du management. Ce sont des preuves de responsabilité, pas des loisirs." },
        { label: 'Tes langues et ton niveau réel', desc: "L'anglais est central en STMG, et l'anglais commercial encore plus. Indique un niveau honnête, avec le cadre européen si tu le connais, et mentionne une certification si tu en as une." },
      ],
    },
    hookExample: {
      title: "Exemples de phrase d'accroche pour un CV STMG",
      examples: [
        "Élève de Terminale STMG spécialité Mercatique, passionnée par la communication digitale et autonome sur Canva et les réseaux sociaux, je recherche un stage en agence ou en service marketing.",
        "Lycéen en Première STMG, à l'aise avec les chiffres et déjà expérimenté en caisse grâce à deux étés en supermarché, je recherche un job étudiant le week-end dans le commerce.",
        "Élève de Terminale STMG spécialité Gestion et Finance, trésorier de l'association sportive de mon lycée, je candidate en BTS Comptabilité et Gestion pour me former au métier de collaborateur comptable.",
        "Élève de Terminale STMG spécialité Ressources Humaines et Communication, déléguée de classe deux années de suite et à l'écoute, je recherche une alternance en assistanat RH à partir de septembre.",
      ],
    },
    skills: {
      title: 'Compétences à valoriser sur un CV STMG',
      items: [
        'Maîtrise avancée du tableur : formules, tableaux croisés dynamiques, graphiques',
        'Lecture et interprétation de documents comptables simples',
        "Construction d'un budget et suivi d'un prévisionnel",
        'Bases du marketing : étude de marché, segmentation, plan de communication',
        'Communication écrite et orale en contexte professionnel',
        'Travail en groupe sur un projet mené de bout en bout',
        "Anglais appliqué au monde de l'entreprise",
        'Organisation, rigueur et respect des échéances',
      ],
    },
    mistakes: {
      title: 'Erreurs à éviter sur un CV STMG',
      items: [
        { label: 'Écrire « STMG » sans préciser la spécialité', desc: "Un profil Gestion et Finance et un profil Mercatique n'intéressent pas les mêmes employeurs. Sans la spécialité, ton CV ne dit presque rien de toi." },
        { label: 'Présenter la filière comme un choix par défaut', desc: "STMG traîne une réputation injuste, et certains élèves la minimisent eux-mêmes. Assume-la : c'est une formation à la gestion et au management, dis-le dans ces termes." },
        { label: 'Transformer le CV en bulletin scolaire', desc: "Lister des matières n'apprend rien à un recruteur. Traduis-les en savoir-faire : « construction d'un budget prévisionnel » parle, « management des organisations » beaucoup moins." },
        { label: 'Oublier le projet de spécialité', desc: "C'est le seul travail long et autonome de ta scolarité. Le passer sous silence, c'est se priver de l'argument le plus concret du CV." },
        { label: 'Surestimer son niveau en bureautique', desc: "Annoncer « Excel avancé » quand on sait faire une somme se voit en trente secondes lors d'un test pratique. Reste précis sur ce que tu sais vraiment faire." },
        { label: 'Négliger la mise en forme', desc: "En gestion et en communication, la présentation d'un document fait partie du métier. Un CV mal aligné envoie un signal involontaire au recruteur." },
      ],
    },
    faq: [
      { q: 'Que veut dire STMG exactement ?', a: "Sciences et Technologies du Management et de la Gestion. C'est l'une des filières technologiques du lycée, orientée vers l'entreprise : gestion, comptabilité, marketing, ressources humaines et systèmes d'information." },
      { q: 'Quelle spécialité STMG mettre en avant sur son CV ?', a: "Le choix se fait en Terminale, parmi Gestion et Finance, Mercatique, Ressources Humaines et Communication, et Systèmes d'Information de Gestion. Sur le CV, indique simplement la tienne et adapte plutôt ta phrase d'accroche au poste visé." },
      { q: 'Peut-on faire un CV STMG sans aucune expérience ?', a: "Oui, et c'est le cas de la majorité des élèves. Ta formation, ton projet de spécialité, tes engagements au lycée et tes centres d'intérêt suffisent à remplir une page utile. Personne n'attend un parcours professionnel à 17 ans." },
      { q: 'Quelles études après un bac STMG ?', a: "Principalement des BTS (MCO, NDRC, GPME, CG, SIO, Communication) et des BUT (GEA, TC, Information-Communication), mais aussi des licences, des écoles de commerce post-bac et des classes préparatoires ECT réservées aux bacheliers technologiques." },
      { q: 'Faut-il joindre un CV à son dossier Parcoursup ?', a: "Parcoursup comporte une rubrique « Activités et centres d'intérêt » qui tient ce rôle. Certaines formations demandent en plus un CV en pièce jointe : prépare-le, il te servira de toute façon pour tes recherches de stage et d'alternance." },
      { q: 'Quel modèle de CV choisir quand on est en STMG ?', a: "Le modèle « STMG » de PremierCV est conçu pour cette filière : sobre, structuré, orienté entreprise. Les modèles « Parcoursup » et « Lycée Pro » conviennent aussi, selon que tu candidates à une formation ou à un employeur." },
    ],
    related: ['cv-bts', 'cv-lyceen', 'cv-parcoursup', 'cv-alternance'],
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
  'cv-bac-pro':       'CV Bac Pro',
  'cv-cap':           'CV CAP',
  'cv-apprentissage': 'CV Apprentissage',
  'cv-stage-seconde': 'CV Stage de Seconde',
  'cv-baby-sitting':  'CV Baby-sitting',
  'cv-restauration':  'CV Restauration',
  'cv-vente':         'CV Vente',
  'cv-animateur-bafa':'CV Animateur BAFA',
  'cv-interim':       'CV Intérim',
  'cv-service-civique': 'CV Service Civique',
  'modele-cv-stmg':     'Modèle CV STMG',
}
