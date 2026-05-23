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
