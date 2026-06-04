/* ─── Données fictives pour les miniatures ────────────────────────────────────
   Trois personas cohérents, réutilisés dans les 6 cards de sélection.
   Structure identique au state cvData de App.jsx.
─────────────────────────────────────────────────────────────────────────── */

/** Léa Martin — Lycéenne Terminale S, vise les sciences de l'environnement */
export const leaData = {
  personal: {
    firstName: 'Léa',
    lastName: 'Martin',
    title: 'Terminale Générale — Spécialités SVT & Physique-Chimie',
    email: 'lea.martin@email.fr',
    phone: '06 12 34 56 78',
    city: 'Toulouse',
    linkedin: 'Lycée Jean Jaurès, Toulouse',
  },
  summary:
    "Je souhaite intégrer une formation en sciences de l'environnement afin de contribuer aux enjeux du développement durable. Passionnée par l'écologie et la biodiversité depuis mon plus jeune âge, j'ai développé une solide culture scientifique grâce à mes spécialités SVT et Physique-Chimie. Mon engagement associatif témoigne de ma volonté d'agir concrètement.",
  experience: [
    {
      id: 'lea-exp1',
      position: 'Stage de 3ème — Sensibilisation environnementale',
      company: 'Association Nature & Vie',
      startDate: 'Avr 2022',
      endDate: 'Avr 2022',
      current: false,
      description:
        'Observation et cartographie de la faune locale\nRédaction d\'un rapport de stage sur la biodiversité urbaine',
    },
    {
      id: 'lea-exp2',
      position: 'Bénévole — Animation ateliers scientifiques',
      company: 'Les Petits Débrouillards',
      startDate: 'Sep 2023',
      endDate: 'Présent',
      current: true,
      description: 'Animation d\'ateliers scientifiques pour enfants les week-ends',
    },
  ],
  education: [
    {
      id: 'lea-edu1',
      degree: 'Terminale Générale — Bac visé mention Très Bien',
      school: 'Lycée Jean Jaurès, Toulouse',
      startDate: '2022',
      endDate: '2025',
    },
    {
      id: 'lea-edu2',
      degree: 'Brevet des Collèges — mention Très Bien',
      school: 'Collège Victor Hugo, Toulouse',
      startDate: '2019',
      endDate: '2022',
    },
  ],
  skills: ['Pack Office', 'Recherche documentaire', 'Prise de parole en public', 'Travail en équipe'],
  projects: [
    {
      id: 'lea-proj1',
      name: 'TPE — Étude de la biodiversité locale',
      description:
        "Projet de groupe analysant l'impact de l'urbanisation sur la faune du parc de la Reynerie",
      link: '',
    },
  ],
  certifications: [],
  languages: [
    { id: 'lea-lang1', language: 'Français', level: 'Natif' },
    { id: 'lea-lang2', language: 'Anglais', level: 'Intermédiaire' },
    { id: 'lea-lang3', language: 'Espagnol', level: 'Débutant' },
  ],
}

/** Thomas Dubois — 19 ans, L2 Histoire, cherche un job étudiant */
export const thomasData = {
  personal: {
    firstName: 'Thomas',
    lastName: 'Dubois',
    title: 'Étudiant L2 Histoire · 19 ans',
    email: 'thomas.dubois@univ-lyon2.fr',
    phone: '07 89 01 23 45',
    city: 'Lyon',
    linkedin: '',
  },
  summary:
    'Disponible les samedis, dimanches et pendant toutes les vacances scolaires. Permis B — véhiculé. Dynamique et ponctuel, habitué au travail en équipe et au contact avec le public.',
  experience: [
    {
      id: 'tom-exp1',
      position: 'Baby-sitter',
      company: 'Famille Leroy',
      startDate: 'Sep 2023',
      endDate: 'Présent',
      current: true,
      description:
        "Garde d'enfants (6 et 8 ans) les mercredis et week-ends\nAide aux devoirs et activités créatives",
    },
    {
      id: 'tom-exp2',
      position: 'Serveur saisonnier',
      company: 'Brasserie du Port',
      startDate: 'Juil 2023',
      endDate: 'Aoû 2023',
      current: false,
      description:
        'Service en salle (80 couverts/soir)\nPrise de commandes et gestion de caisse',
    },
    {
      id: 'tom-exp3',
      position: 'Bénévole',
      company: 'Croix-Rouge Lyon',
      startDate: 'Oct 2022',
      endDate: 'Juin 2023',
      current: false,
      description: 'Collectes de fonds et distributions alimentaires',
    },
  ],
  education: [
    {
      id: 'tom-edu1',
      degree: 'Licence Histoire — L2',
      school: 'Université Lumière Lyon 2',
      startDate: 'Sep 2023',
      endDate: 'Présent',
    },
    {
      id: 'tom-edu2',
      degree: 'Baccalauréat Général',
      school: 'Lycée du Parc, Lyon',
      startDate: '2021',
      endDate: '2023',
    },
  ],
  skills: ['Sens du service', 'Travail en équipe', 'Ponctualité', 'Permis B', "Esprit d'initiative"],
  projects: [],
  certifications: [
    { id: 'tom-cert1', name: 'PSC1 — Premiers Secours', organization: 'Croix-Rouge', date: '2022' },
  ],
  languages: [
    { id: 'tom-lang1', language: 'Français', level: 'Natif' },
    { id: 'tom-lang2', language: 'Anglais', level: 'Intermédiaire' },
    { id: 'tom-lang3', language: 'Espagnol', level: 'Débutant' },
  ],
}

/** Lucas Roux — Terminale Bac Pro Cuisine, cherche un stage */
export const lucasData = {
  personal: {
    firstName: 'Lucas',
    lastName: 'Roux',
    title: 'Bac Pro Cuisine — Lycée Professionnel des Métiers',
    email: 'lucas.roux@email.fr',
    phone: '06 23 45 67 89',
    city: 'Bordeaux',
    linkedin: '',
  },
  summary:
    "Élève en Terminale Bac Pro Cuisine passionné par la gastronomie française. Je recherche un stage de 6 semaines pour développer mes compétences en restauration. Sérieux, ponctuel et motivé, j'apprécie le travail en brigade et le contact avec les clients.",
  experience: [
    {
      id: 'luc-exp1',
      position: 'Stage — Commis de cuisine',
      company: 'Restaurant Le Bouchon Bordelais',
      startDate: 'Jan 2024',
      endDate: 'Fév 2024',
      current: false,
      description:
        'Préparation des entrées froides et chaudes\nGestion des stocks et des commandes\nRespect des normes HACCP',
    },
    {
      id: 'luc-exp2',
      position: 'Stage — Aide cuisine',
      company: 'Hôtel Mercure Bordeaux',
      startDate: 'Avr 2023',
      endDate: 'Mai 2023',
      current: false,
      description: 'Assistance en cuisine gastronomique\nPlonge et entretien du matériel',
    },
  ],
  education: [
    {
      id: 'luc-edu1',
      degree: 'Bac Pro Cuisine',
      school: 'Lycée Professionnel des Métiers — Bordeaux',
      startDate: '2022',
      endDate: '2025',
    },
    {
      id: 'luc-edu2',
      degree: 'CAP Cuisine',
      school: 'Lycée Professionnel des Métiers — Bordeaux',
      startDate: '2020',
      endDate: '2022',
    },
  ],
  skills: ['Cuisine française', 'Pâtisserie', 'Normes HACCP', 'Travail en équipe', 'Sens du service'],
  projects: [
    {
      id: 'luc-proj1',
      name: 'Cuisine du monde',
      description: "Passionné par les cuisines étrangères, j'explore régulièrement de nouvelles recettes.",
      link: '',
    },
  ],
  certifications: [
    { id: 'luc-cert1', name: 'HACCP — Hygiène alimentaire', organization: 'INFA', date: '2023' },
    { id: 'luc-cert2', name: 'PSC1 — Premiers Secours', organization: 'Croix-Rouge', date: '2022' },
  ],
  languages: [
    { id: 'luc-lang1', language: 'Français', level: 'Natif' },
    { id: 'luc-lang2', language: 'Anglais', level: 'Débutant' },
  ],
}

/** Camille Bernard — BTS SIO option SLAM, Toulouse */
export const camilleData = {
  personal: {
    firstName: 'Camille',
    lastName: 'Bernard',
    title: 'BTS SIO option SLAM — Développement web',
    email: 'camille.bernard@email.fr',
    phone: '06 34 56 78 90',
    city: 'Toulouse',
    linkedin: 'linkedin.com/in/camille-bernard',
  },
  summary:
    "Étudiante en 2ème année de BTS SIO option SLAM, passionnée par le développement web et les nouvelles technologies. Je recherche une alternance ou un stage de fin d'études pour mettre en pratique mes compétences en développement full-stack.",
  experience: [
    {
      id: 'cam-exp1',
      position: 'Stage — Développeuse web',
      company: 'Agence Pixel & Code',
      startDate: 'Jan 2024',
      endDate: 'Mar 2024',
      current: false,
      description:
        "Développement d'une application web en PHP/MySQL\nIntégration de maquettes Figma en HTML/CSS\nTests unitaires et rédaction de documentation technique",
    },
    {
      id: 'cam-exp2',
      position: 'Alternante — Support informatique',
      company: 'Mairie de Toulouse',
      startDate: 'Sep 2023',
      endDate: 'Déc 2023',
      current: false,
      description: 'Assistance aux utilisateurs (ticketing)\nInstallation et configuration de postes de travail',
    },
  ],
  education: [
    {
      id: 'cam-edu1',
      degree: 'BTS SIO option SLAM',
      school: 'Lycée Pierre de Fermat, Toulouse',
      startDate: '2022',
      endDate: '2024',
    },
    {
      id: 'cam-edu2',
      degree: 'Baccalauréat STI2D',
      school: 'Lycée Déodat de Séverac, Toulouse',
      startDate: '2019',
      endDate: '2022',
    },
  ],
  skills: ['PHP / MySQL', 'JavaScript', 'HTML / CSS', 'React', 'Git / GitHub', 'Figma', 'Méthode Agile'],
  projects: [
    {
      id: 'cam-proj1',
      name: 'Application de gestion de bibliothèque',
      description:
        "Développement d'une app web complète avec PHP, MySQL, JavaScript. Catalogue, emprunts, retours, réservations.",
      link: 'github.com/camille-b',
    },
    {
      id: 'cam-proj2',
      name: 'Site e-commerce (projet scolaire)',
      description: "Création d'un site de vente en ligne avec panier, paiement simulé et espace admin.",
      link: '',
    },
  ],
  certifications: [
    { id: 'cam-cert1', name: 'TOEIC 785/990', organization: 'ETS', date: '2023' },
  ],
  languages: [
    { id: 'cam-lang1', language: 'Français', level: 'Natif' },
    { id: 'cam-lang2', language: 'Anglais', level: 'Intermédiaire' },
  ],
}

/** Alexia Morel — Terminale STMG spé Marketing, Nantes */
export const alexiaData = {
  personal: {
    firstName: 'Alexia',
    lastName: 'Morel',
    title: 'Terminale STMG — Spécialité Marketing',
    email: 'alexia.morel@email.fr',
    phone: '07 45 67 89 01',
    city: 'Nantes',
    linkedin: '',
  },
  summary:
    "Élève en Terminale STMG spécialité Marketing, curieuse et créative. Je suis à la recherche d'un stage dans le commerce ou la communication pour découvrir le monde professionnel et mettre en pratique mes connaissances en mercatique.",
  experience: [
    {
      id: 'ale-exp1',
      position: 'Stage de découverte',
      company: 'Fnac Nantes Atlantis',
      startDate: 'Nov 2023',
      endDate: 'Nov 2023',
      current: false,
      description:
        "Découverte du fonctionnement d'un magasin multimédia\nAccueil clients et orientation en rayon\nParticipation à un réassort de rayons",
    },
    {
      id: 'ale-exp2',
      position: "Job d'été — Hôtesse de caisse",
      company: 'Intermarché Nantes',
      startDate: 'Juil 2023',
      endDate: 'Aoû 2023',
      current: false,
      description: 'Encaissement et service client\nRespect des procédures hygiène et sécurité',
    },
  ],
  education: [
    {
      id: 'ale-edu1',
      degree: 'Terminale STMG — spécialité Marketing',
      school: 'Lycée Nelson Mandela, Nantes',
      startDate: '2022',
      endDate: '2025',
    },
    {
      id: 'ale-edu2',
      degree: 'Brevet des Collèges — mention Assez Bien',
      school: 'Collège Jules Verne, Nantes',
      startDate: '2019',
      endDate: '2022',
    },
  ],
  skills: ['Pack Office', 'Canva', 'Réseaux sociaux', 'Communication écrite', 'Travail en équipe'],
  projects: [
    {
      id: 'ale-proj1',
      name: "Projet Mercatique — Lancement d'un produit local",
      description:
        "Étude de marché et plan de communication pour un commerce local nantais. Présentation devant un jury.",
      link: '',
    },
  ],
  certifications: [
    { id: 'ale-cert1', name: 'PIX — Compétences numériques (niveau 2)', organization: 'PIX', date: '2024' },
  ],
  languages: [
    { id: 'ale-lang1', language: 'Français', level: 'Natif' },
    { id: 'ale-lang2', language: 'Anglais', level: 'Intermédiaire' },
    { id: 'ale-lang3', language: 'Espagnol', level: 'Débutant' },
  ],
}

/** Yasmine Benali — L3 Informatique, cherche une alternance développement web */
export const alternanceData = {
  personal: {
    firstName: 'Yasmine',
    lastName: 'Benali',
    title: "En recherche d'alternance — Développement web",
    email: 'yasmine.benali@etu-univ.fr',
    phone: '06 78 90 12 34',
    city: 'Grenoble',
    linkedin: 'linkedin.com/in/yasmine-benali',
  },
  summary:
    "Étudiante en 3ème année de Licence Informatique, je recherche une alternance en développement web à partir de septembre 2025 (rythme 3 semaines entreprise / 1 semaine école). Passionnée par le développement front-end et l'expérience utilisateur, je maîtrise React, JavaScript et les bases du back-end Node.js. Rigoureuse et curieuse, j'aime apprendre en faisant.",
  experience: [
    {
      id: 'yas-exp1',
      position: 'Stage — Développeuse front-end',
      company: 'StartupGrenoble SAS',
      startDate: 'Avr 2024',
      endDate: 'Juin 2024',
      current: false,
      description:
        "Développement de nouvelles fonctionnalités en React (hooks, Context API)\nIntégration de maquettes Figma en HTML/CSS responsive\nParticipation aux sprints Agile et revues de code",
    },
    {
      id: 'yas-exp2',
      position: 'Tutrice informatique',
      company: "Université Grenoble Alpes",
      startDate: 'Sep 2023',
      endDate: 'Présent',
      current: true,
      description:
        "Aide aux devoirs hebdomadaire pour étudiants de L1 et L2 en algorithmique et Python",
    },
  ],
  education: [
    {
      id: 'yas-edu1',
      degree: 'Licence Informatique — L3 (en cours)',
      school: 'Université Grenoble Alpes',
      startDate: '2022',
      endDate: '2025',
    },
    {
      id: 'yas-edu2',
      degree: 'Baccalauréat Général — mention Bien',
      school: 'Lycée Stendhal, Grenoble',
      startDate: '2019',
      endDate: '2022',
    },
  ],
  skills: ['React / JavaScript', 'HTML / CSS', 'Node.js', 'Python', 'Git / GitHub', 'Figma', 'SQL'],
  projects: [
    {
      id: 'yas-proj1',
      name: 'TaskFlow — Application de gestion de tâches',
      description:
        "Application React avec authentification JWT, drag & drop, stockage en base SQLite. Projet réalisé en équipe de 3.",
      link: 'github.com/yasmine-b/taskflow',
    },
    {
      id: 'yas-proj2',
      name: 'Portfolio personnel',
      description: "Site vitrine responsive présentant mes projets et compétences, déployé sur Vercel.",
      link: 'yasmine-dev.fr',
    },
  ],
  certifications: [
    { id: 'yas-cert1', name: 'TOEIC 820/990', organization: 'ETS Global', date: '2024' },
    { id: 'yas-cert2', name: 'PIX — Niveau Expert', organization: 'PIX', date: '2023' },
  ],
  languages: [
    { id: 'yas-lang1', language: 'Français', level: 'Natif' },
    { id: 'yas-lang2', language: 'Anglais', level: 'Avancé' },
    { id: 'yas-lang3', language: 'Arabe', level: 'Courant' },
  ],
}

/** Sarah Bernard — Master Marketing Digital SKEMA, ex-stagiaire L'Oréal & Carrefour */
export const sarahData = {
  personal: {
    firstName: 'Sarah',
    lastName: 'Bernard',
    title: 'Chargée de Marketing Digital',
    email: 'sarah.bernard@gmail.com',
    phone: '06 45 67 89 01',
    city: 'Paris',
    linkedin: 'linkedin.com/in/sarah-bernard',
  },
  summary:
    "Jeune diplômée du Master Marketing Digital de SKEMA Business School, avec 18 mois d'expérience en alternance et stage chez L'Oréal et Carrefour. Spécialisée en acquisition digitale et gestion de campagnes Google & Meta Ads. À la recherche d'un premier CDI dans le marketing digital.",
  experience: [
    {
      id: 'sar-exp1',
      position: 'Alternante Marketing Digital',
      company: 'Carrefour',
      startDate: 'Sep 2023',
      endDate: 'Sep 2024',
      current: false,
      description:
        "Pilotage des campagnes Google Ads (budget 80 k€/mois)\nAugmentation du ROI de +23 % en 6 mois\nProduction de 40+ contenus social media mensuels",
    },
    {
      id: 'sar-exp2',
      position: 'Stagiaire Marketing & Communication',
      company: "L'Oréal",
      startDate: 'Mar 2023',
      endDate: 'Aoû 2023',
      current: false,
      description:
        'Coordination de campagnes influenceurs (portée 2 M abonnés)\nAnalyse de performance et reporting hebdomadaire KPIs',
    },
  ],
  education: [
    {
      id: 'sar-edu1',
      degree: 'Master Marketing Digital',
      school: 'SKEMA Business School',
      startDate: '2022',
      endDate: '2024',
    },
    {
      id: 'sar-edu2',
      degree: 'Bachelor Marketing & Communication',
      school: 'SKEMA Business School',
      startDate: '2019',
      endDate: '2022',
    },
  ],
  skills: [
    'Google Ads',
    'Meta Ads',
    'Salesforce',
    'Adobe Creative Suite',
    'Google Analytics 4',
    'SEO / SEM',
    'Créativité',
    'Leadership',
    'Rigueur',
  ],
  projects: [
    {
      id: 'sar-proj1',
      name: 'Mémoire de Master — IA générative & Content Marketing',
      description:
        "Étude de l'impact de l'IA générative sur les stratégies de contenu, avec recommandations opérationnelles pour des marques retail",
      link: '',
    },
  ],
  certifications: [
    { id: 'sar-cert1', name: 'Google Analytics 4 Certified', organization: 'Google', date: '2024' },
    { id: 'sar-cert2', name: 'Meta Blueprint Certified', organization: 'Meta', date: '2023' },
  ],
  languages: [
    { id: 'sar-lang1', language: 'Français', level: 'Natif' },
    { id: 'sar-lang2', language: 'Anglais', level: 'Courant' },
    { id: 'sar-lang3', language: 'Espagnol', level: 'Intermédiaire' },
  ],
}
