/* ─── TemplateSelector — Riso Zine + aperçu réel ─────────────────────────────
   Cartes pivotées, punaises, rendu réel du CV mis à l'échelle.
─────────────────────────────────────────────────────────────────────────── */
import { useState, useEffect, useRef } from 'react'
import { templateMap } from '../templates/templateMap'

/* ═══════════════════════════════════════════════════════════════════════════
   DONNÉES EXEMPLE — un profil distinct et bien rempli par template
═══════════════════════════════════════════════════════════════════════════ */

const makeCV = (personal, summary, qualities, experience, education, skills, projects, certifications, languages) =>
  ({ personal, summary, qualities, experience, education, skills, projects, certifications, languages })

/* ── Moderne : développeur web junior, profil tech ── */
const CV_MODERNE = makeCV(
  { firstName: 'Lucas', lastName: 'Bernard', title: 'Développeur Web Junior', email: 'lucas.bernard@gmail.com', phone: '06 23 45 67 89', city: 'Lyon', linkedin: 'linkedin.com/in/lucasbernard', photo: null, photoEnabled: false },
  'Développeur web passionné par la création d\'interfaces modernes et performantes. Maîtrise de React, Node.js et des bonnes pratiques UI/UX. À la recherche d\'un premier poste pour mettre en pratique mes compétences dans une équipe ambitieuse.',
  ['Curiosité', 'Rigueur', 'Autonomie', 'Esprit d\'équipe'],
  [
    { id:'1', position:'Développeur Front-end (Stage)', company:'Agence Pixel, Lyon', startDate:'2023-04', endDate:'2023-07', current:false, description:'Développement de composants React, intégration de maquettes Figma, correction de bugs et optimisation des performances. Collaboration avec l\'équipe design.' },
    { id:'2', position:'Assistant informatique', company:'Mairie de Caluire', startDate:'2022-07', endDate:'2022-08', current:false, description:'Maintenance du parc informatique, assistance aux utilisateurs, mise à jour des logiciels et sauvegardes régulières.' },
    { id:'3', position:'Tuteur en mathématiques', company:'Indépendant', startDate:'2021-09', endDate:'2023-06', current:false, description:'Cours particuliers de maths et informatique pour lycéens, niveau 1ère et Terminale.' },
  ],
  [
    { id:'1', degree:'Bachelor Informatique', school:'IUT Lyon 1', startDate:'2020-09', endDate:'2023-06' },
    { id:'2', degree:'Baccalauréat Scientifique', school:'Lycée Saint-Exupéry, Lyon', startDate:'2017-09', endDate:'2020-06' },
  ],
  ['React', 'JavaScript (ES6+)', 'Node.js', 'HTML / CSS', 'Git & GitHub', 'Figma', 'SQL', 'TypeScript'],
  [
    { id:'1', name:'Portfolio personnel', description:'Site web vitrine développé avec React et Vite, déployé sur Vercel. Présente mes projets avec animations CSS.', link:'' },
    { id:'2', name:'App météo', description:'Application météo en React avec API OpenWeatherMap, géolocalisation et recherche par ville.', link:'' },
  ],
  [{ id:'1', name:'Certification JavaScript (freeCodeCamp)', organization:'freeCodeCamp', date:'2023-01' }],
  [{ id:'1', language:'Anglais', level:'Courant (B2)' }, { id:'2', language:'Espagnol', level:'Notions (A2)' }]
)

/* ── Minimaliste : designer graphique, profil créatif ── */
const CV_MINIMALISTE = makeCV(
  { firstName: 'Sophie', lastName: 'Martin', title: 'Graphiste & UX Designer', email: 'sophie.martin@design.fr', phone: '06 87 65 43 21', city: 'Bordeaux', linkedin: 'linkedin.com/in/sophiemartin', photo: null, photoEnabled: false },
  'Graphiste diplômée avec 2 ans d\'expérience en design print et digital. Spécialisée en identité visuelle et UX design. Sensible aux détails typographiques et à la cohérence visuelle des marques.',
  ['Créativité', 'Précision', 'Écoute', 'Organisation'],
  [
    { id:'1', position:'Graphiste Junior', company:'Studio Forme, Bordeaux', startDate:'2022-09', endDate:'2024-01', current:false, description:'Création d\'identités visuelles, mise en page de brochures et supports print, design de newsletters et bannières digitales pour des PME locales.' },
    { id:'2', position:'Graphiste Freelance', company:'Clients indépendants', startDate:'2021-06', endDate:'2022-08', current:false, description:'Logos, chartes graphiques, illustrations pour des artisans et associations. Gestion autonome des projets de brief au BAT.' },
    { id:'3', position:'Stage design editorial', company:'Éditions Sud-Ouest', startDate:'2021-02', endDate:'2021-05', current:false, description:'Maquettage de livres et magazines, retouche photo, préparation des fichiers pour l\'impression offset.' },
  ],
  [
    { id:'1', degree:'BTS Design Graphique', school:'École Supérieure d\'Art, Bordeaux', startDate:'2019-09', endDate:'2021-06' },
    { id:'2', degree:'Baccalauréat Arts Appliqués', school:'Lycée Camille Jullian, Bordeaux', startDate:'2016-09', endDate:'2019-06' },
  ],
  ['Adobe Illustrator', 'Photoshop', 'InDesign', 'Figma', 'After Effects', 'Canva', 'Procreate', 'WordPress'],
  [
    { id:'1', name:'Refonte identité Café Lola', description:'Création complète du logo, menu, emballages et supports réseaux sociaux pour un café bordelais.', link:'' },
    { id:'2', name:'Application Musée Moderniste', description:'Prototype UX/UI d\'une application mobile de visite guidée, réalisé sur Figma avec tests utilisateurs.', link:'' },
  ],
  [{ id:'1', name:'Adobe Certified Associate', organization:'Adobe', date:'2022-03' }],
  [{ id:'1', language:'Anglais', level:'Courant (B2)' }, { id:'2', language:'Italien', level:'Intermédiaire (B1)' }]
)

/* ── Alternance : marketing digital, licence pro ── */
const CV_ALTERNANCE = makeCV(
  { firstName: 'Hugo', lastName: 'Leroux', title: 'Alternant Marketing Digital — Licence Pro', email: 'hugo.leroux@gmail.com', phone: '07 12 34 56 78', city: 'Nantes', linkedin: 'linkedin.com/in/hugoleroux', photo: null, photoEnabled: false },
  'Étudiant en Licence Professionnelle Marketing Digital, en recherche d\'alternance à partir de septembre. Expérience en gestion de campagnes Google Ads et en community management. Motivé par les environnements e-commerce en croissance.',
  ['Dynamisme', 'Rigueur', 'Curiosité', 'Proactivité'],
  [
    { id:'1', position:'Assistant Marketing Digital (Alternance)', company:'ShopEasy, Nantes', startDate:'2022-09', endDate:'2023-06', current:false, description:'Gestion des campagnes Google Ads et Meta Ads, rédaction de contenus SEO, suivi des KPIs via Google Analytics 4. Augmentation du trafic organique de 35% en 6 mois.' },
    { id:'2', position:'Community Manager (Stage)', company:'Agence Influence+', startDate:'2022-03', endDate:'2022-06', current:false, description:'Animation des réseaux sociaux (Instagram, TikTok, LinkedIn), planification éditoriale, reportings mensuels. Croissance de 2 000 abonnés en 3 mois.' },
    { id:'3', position:'Vendeur', company:'Fnac Nantes', startDate:'2021-06', endDate:'2021-08', current:false, description:'Conseil client rayon téléphonie, encaissement, gestion des retours et du stock. Atteinte des objectifs de vente à 110%.' },
  ],
  [
    { id:'1', degree:'Licence Pro Marketing Digital', school:'IUT de Nantes', startDate:'2023-09', endDate:'2024-06' },
    { id:'2', degree:'BTS Négociation & Digitalisation de la Relation Client', school:'Lycée Jules Verne, Nantes', startDate:'2020-09', endDate:'2022-06' },
    { id:'3', degree:'Baccalauréat ES', school:'Lycée Clémenceau, Nantes', startDate:'2017-09', endDate:'2020-06' },
  ],
  ['Google Ads', 'Meta Ads Manager', 'Google Analytics 4', 'SEO/SEA', 'Canva', 'HubSpot', 'Notion', 'Excel avancé'],
  [
    { id:'1', name:'Stratégie TikTok — ShopEasy', description:'Lancement du compte TikTok de la marque : 8 000 abonnés en 3 mois, 3 vidéos virales > 100k vues.', link:'' },
  ],
  [
    { id:'1', name:'Google Analytics 4 Certification', organization:'Google', date:'2023-09' },
    { id:'2', name:'Meta Blueprint — Facebook Ads', organization:'Meta', date:'2023-06' },
  ],
  [{ id:'1', language:'Anglais', level:'Courant (B2)' }, { id:'2', language:'Espagnol', level:'Débutant (A2)' }]
)

/* ── Parcoursup : lycéenne terminale, candidature post-bac ── */
const CV_PARCOURSUP = makeCV(
  { firstName: 'Emma', lastName: 'Petit', title: 'Élève de Terminale — Candidature BTS Tourisme', email: 'emma.petit@lycee.fr', phone: '06 44 55 66 77', city: 'Nice', linkedin: '', photo: null, photoEnabled: false },
  'Élève de Terminale STHR passionnée par le tourisme et l\'hospitalité. Engagée dans la vie scolaire et associative, sérieuse et organisée. Je souhaite intégrer un BTS Tourisme pour me former aux métiers de l\'accueil et du voyage.',
  ['Sérieux', 'Curiosité', 'Sens du service', 'Langues'],
  [
    { id:'1', position:'Hôtesse d\'accueil (Bénévole)', company:'Festival Jazz à Nice', startDate:'2023-07', endDate:'2023-07', current:false, description:'Accueil et orientation des visiteurs, vente de programmes, gestion des files d\'attente. Travail en équipe sur 5 jours.' },
    { id:'2', position:'Serveuse (Job saisonnier)', company:'Restaurant Le Petit Port, Nice', startDate:'2023-07', endDate:'2023-08', current:false, description:'Service en salle, prise de commandes, encaissement. Clientèle internationale, pratique de l\'anglais et de l\'italien au quotidien.' },
    { id:'3', position:'Baby-sitter', company:'Famille Dubois', startDate:'2022-09', endDate:'2023-06', current:false, description:'Garde de 2 enfants après l\'école, aide aux devoirs, activités et préparation des repas chaque semaine.' },
  ],
  [
    { id:'1', degree:'Terminale STHR (Sciences et Technologies de l\'Hôtellerie et de la Restauration)', school:'Lycée Hôtelier de Nice', startDate:'2023-09', endDate:'2024-06' },
    { id:'2', degree:'Première STHR', school:'Lycée Hôtelier de Nice', startDate:'2022-09', endDate:'2023-06' },
    { id:'3', degree:'Brevet des Collèges (mention Bien)', school:'Collège Massena, Nice', startDate:'2018-09', endDate:'2022-06' },
  ],
  ['Accueil client', 'Service en salle', 'Pack Office', 'Réseaux sociaux', 'Permis B (en cours)'],
  [],
  [{ id:'1', name:'DELF B1', organization:'Alliance Française', date:'2022-06' }],
  [{ id:'1', language:'Anglais', level:'Courant (B2)' }, { id:'2', language:'Italien', level:'Intermédiaire (B1)' }, { id:'3', language:'Espagnol', level:'Notions (A2)' }]
)

/* ── Job Étudiant : licence psycho, petits boulots ── */
const CV_ETUDIANT = makeCV(
  { firstName: 'Tom', lastName: 'Girard', title: 'Étudiant Licence 2 Psychologie — Job Étudiant', email: 'tom.girard@univ.fr', phone: '06 99 88 77 66', city: 'Toulouse', linkedin: '', photo: null, photoEnabled: false },
  'Étudiant en L2 Psychologie, disponible les week-ends et pendant les vacances universitaires. Sérieux, ponctuel et à l\'aise avec le contact client. Expérience en vente et en animation. Permis B.',
  ['Ponctualité', 'Souriant', 'Adaptable', 'Dynamique'],
  [
    { id:'1', position:'Caissier / Hôte d\'accueil', company:'Super U, Toulouse', startDate:'2023-09', endDate:'2024-01', current:true, description:'Encaissement, accueil et orientation des clients, gestion des retours. Travail en équipe les week-ends et jours fériés.' },
    { id:'2', position:'Animateur secteur jeunesse', company:'Centre de Loisirs Arc-en-Ciel', startDate:'2023-07', endDate:'2023-08', current:false, description:'Animation d\'activités sportives et créatives pour enfants de 6 à 12 ans. Responsable d\'un groupe de 15 enfants.' },
    { id:'3', position:'Livreur vélo', company:'UberEats', startDate:'2022-09', endDate:'2023-06', current:false, description:'Livraison de repas à vélo, gestion des commandes via l\'application, sens de l\'orientation en milieu urbain.' },
  ],
  [
    { id:'1', degree:'Licence 2 Psychologie', school:'Université Toulouse Jean Jaurès', startDate:'2023-09', endDate:'2024-06' },
    { id:'2', degree:'Licence 1 Psychologie', school:'Université Toulouse Jean Jaurès', startDate:'2022-09', endDate:'2023-06' },
    { id:'3', degree:'Baccalauréat L (mention Assez Bien)', school:'Lycée Berthelot, Toulouse', startDate:'2019-09', endDate:'2022-06' },
  ],
  ['Encaissement', 'Contact client', 'Travail en équipe', 'Ponctualité', 'Permis B', 'Pack Office'],
  [],
  [{ id:'1', name:'BAFA', organization:'Ministère de l\'Éducation', date:'2023-06' }],
  [{ id:'1', language:'Anglais', level:'Intermédiaire (B1)' }]
)

/* ── Premier Emploi : master RH, jeune diplômée ── */
const CV_PREMIEREMPLOI = makeCV(
  { firstName: 'Chloé', lastName: 'Moreau', title: 'Chargée RH Junior — Master Ressources Humaines', email: 'chloe.moreau@gmail.com', phone: '06 11 22 33 44', city: 'Paris', linkedin: 'linkedin.com/in/chloemoreau-rh', photo: null, photoEnabled: false },
  'Jeune diplômée d\'un Master RH avec une double expérience en recrutement et en gestion administrative. Rigoureuse, à l\'écoute et orientée résultats. Je recherche un premier poste de Chargée RH pour m\'investir dans une entreprise à taille humaine ou un grand groupe.',
  ['Écoute', 'Rigueur', 'Discrétion', 'Empathie'],
  [
    { id:'1', position:'Assistante RH (Alternance)', company:'Capgemini, Paris La Défense', startDate:'2022-09', endDate:'2023-08', current:false, description:'Gestion de l\'onboarding des nouveaux collaborateurs, suivi des contrats et DPAE, tri de CVs, organisation des entretiens. Interface avec les managers opérationnels.' },
    { id:'2', position:'Chargée de recrutement (Stage)', company:'Cabinet Hays Recruitment', startDate:'2022-02', endDate:'2022-06', current:false, description:'Sourcing de candidats sur LinkedIn Recruiter, rédaction d\'annonces, conduite d\'entretiens téléphoniques, suivi du pipeline. Spécialité IT et ingénierie.' },
    { id:'3', position:'Assistante administrative', company:'CPAM de Paris', startDate:'2021-07', endDate:'2021-08', current:false, description:'Traitement de dossiers, gestion du courrier, accueil téléphonique et physique des assurés sociaux.' },
  ],
  [
    { id:'1', degree:'Master 2 Ressources Humaines & Management', school:'IAE Paris — Université Paris 1 Panthéon-Sorbonne', startDate:'2022-09', endDate:'2023-08' },
    { id:'2', degree:'Licence RH & Management des organisations', school:'IAE Paris', startDate:'2019-09', endDate:'2022-06' },
    { id:'3', degree:'Baccalauréat Économique & Social (mention TB)', school:'Lycée Buffon, Paris', startDate:'2016-09', endDate:'2019-06' },
  ],
  ['SIRH (Workday, SAP)', 'Recrutement & sourcing', 'LinkedIn Recruiter', 'Droit du travail', 'Pack Office', 'Excel (tableaux croisés)', 'Gestion de paie (notions)'],
  [
    { id:'1', name:'Mémoire : Marque employeur et fidélisation', description:'Recherche qualitative sur les leviers de fidélisation des jeunes talents (25 entretiens + analyse quantitative).', link:'' },
  ],
  [
    { id:'1', name:'TOEIC 940', organization:'ETS', date:'2023-04' },
    { id:'2', name:'Diplôme Comptabilité (DELF)', organization:'MEN', date:'2022-09' },
  ],
  [{ id:'1', language:'Anglais', level:'Courant (C1)' }, { id:'2', language:'Allemand', level:'Intermédiaire (B1)' }]
)

/* ── Lycée Pro : CAP Cuisine ── */
const CV_LYCEEPRO = makeCV(
  { firstName: 'Nathan', lastName: 'Favre', title: 'Apprenti Cuisinier — CAP Cuisine', email: 'nathan.favre@mail.com', phone: '06 55 44 33 22', city: 'Grenoble', linkedin: '', photo: null, photoEnabled: false },
  'Apprenti cuisinier en CAP, passionné par la gastronomie et les produits frais de saison. Rigoureux, ponctuel et habitué au rythme du service en restauration. Recherche un poste de commis de cuisine pour mettre en pratique mes apprentissages.',
  ['Sérieux', 'Passion', 'Rapidité', 'Propreté'],
  [
    { id:'1', position:'Commis de cuisine (Alternance)', company:'Restaurant Le Vercors, Grenoble', startDate:'2023-09', endDate:'2024-06', current:true, description:'Préparation des entrées et desserts, participation aux services midi et soir, entretien du poste de travail. Apprentissage des techniques de cuisson et des bases de la pâtisserie.' },
    { id:'2', position:'Plongeur / Aide-cuisine', company:'Brasserie des Alpes', startDate:'2023-07', endDate:'2023-08', current:false, description:'Plonge, aide à la préparation des légumes et des sauces, dressage simple des assiettes en période de forte affluence.' },
    { id:'3', position:'Aide en boulangerie (Job saisonnier)', company:'Boulangerie Durand', startDate:'2022-07', endDate:'2022-08', current:false, description:'Préparation de viennoiseries, mise en rayon, vente et encaissement. Travail dès 5h du matin.' },
  ],
  [
    { id:'1', degree:'CAP Cuisine (en cours)', school:'Lycée professionnel Aristide Bergès, Grenoble', startDate:'2022-09', endDate:'2024-06' },
    { id:'2', degree:'Brevet des Collèges', school:'Collège Stendhal, Grenoble', startDate:'2018-09', endDate:'2022-06' },
  ],
  ['Cuissons & techniques de base', 'Hygiène HACCP', 'Dressage des assiettes', 'Gestion des stocks', 'Pâtisserie de base', 'Travail en équipe'],
  [],
  [{ id:'1', name:'PSC1 — Premiers Secours', organization:'Croix-Rouge', date:'2023-03' }],
  [{ id:'1', language:'Anglais', level:'Notions (A2)' }]
)

/* ── BTS : BTS commerce international ── */
const CV_BTS = makeCV(
  { firstName: 'Julie', lastName: 'Blanc', title: 'Étudiante BTS Commerce International', email: 'julie.blanc@bts.fr', phone: '07 77 66 55 44', city: 'Strasbourg', linkedin: 'linkedin.com/in/julieblanc', photo: null, photoEnabled: false },
  'Étudiante en BTS Commerce International avec une appétence pour les marchés allemands et anglophones. Organisée, rigoureuse et polyglotte. Stage effectué en entreprise d\'import-export à Strasbourg. Recherche une alternance ou un emploi en commerce international.',
  ['Organisation', 'Rigueur', 'Langues', 'Esprit commercial'],
  [
    { id:'1', position:'Assistante commerce export (Stage)', company:'EuroTrade GmbH, Kehl (Allemagne)', startDate:'2023-05', endDate:'2023-07', current:false, description:'Suivi des commandes clients en Allemagne et Autriche, rédaction de devis et factures proforma, gestion des documents douaniers (EUR.1, certificats d\'origine).' },
    { id:'2', position:'Vendeuse (Job étudiant)', company:'Zara, Strasbourg', startDate:'2022-10', endDate:'2023-04', current:false, description:'Vente, conseil client, réassort des rayons, inventaire. Clientèle internationale (allemande, suisse) servie en anglais et en allemand.' },
    { id:'3', position:'Hôtesse de caisse', company:'Carrefour Illkirch', startDate:'2022-07', endDate:'2022-08', current:false, description:'Encaissement, gestion des files, fidélisation clients. Remplacement pendant la période estivale.' },
  ],
  [
    { id:'1', degree:'BTS Commerce International B/L', school:'Lycée Couffignal, Strasbourg', startDate:'2022-09', endDate:'2024-06' },
    { id:'2', degree:'Baccalauréat STMG (mention Bien)', school:'Lycée Kléber, Strasbourg', startDate:'2019-09', endDate:'2022-06' },
  ],
  ['Techniques de négoce international', 'Incoterms & douanes', 'Excel & CRM', 'Rédaction commerciale', 'Salesforce (bases)', 'Pack Office'],
  [
    { id:'1', name:'Étude de marché — Alimentation bio au Maroc', description:'Analyse quantitative et qualitative du marché marocain pour une PME alsacienne souhaitant exporter ses produits bios.', link:'' },
  ],
  [
    { id:'1', name:'TOEIC 875', organization:'ETS', date:'2023-11' },
    { id:'2', name:'Zertifikat Deutsch B2 (Goethe)', organization:'Goethe Institut', date:'2022-05' },
  ],
  [{ id:'1', language:'Anglais', level:'Courant (C1)' }, { id:'2', language:'Allemand', level:'Courant (B2)' }, { id:'3', language:'Espagnol', level:'Notions (A2)' }]
)

/* ── STMG : terminale STMG, candidature BTS MUC ── */
const CV_STMG = makeCV(
  { firstName: 'Axel', lastName: 'Dubois', title: 'Élève Terminale STMG — Candidature BTS MCO', email: 'axel.dubois@stu.fr', phone: '06 33 22 11 00', city: 'Lille', linkedin: '', photo: null, photoEnabled: false },
  'Élève de Terminale STMG option Marketing, passionné par le commerce et la gestion d\'entreprise. Impliqué dans le Bureau Des Élèves, à l\'aise à l\'oral et en relation client. Je souhaite préparer un BTS Management Commercial Opérationnel.',
  ['Commerce', 'Leadership', 'Initiative', 'Communication'],
  [
    { id:'1', position:'Employé libre-service (Job étudiant)', company:'Leclerc, Lille', startDate:'2023-10', endDate:'2024-01', current:false, description:'Mise en rayon, gestion des stocks, étiquetage des produits. Travail en équipe les samedis et pendant les vacances scolaires.' },
    { id:'2', position:'Vendeur (Job d\'été)', company:'Décathlon, Villeneuve d\'Ascq', startDate:'2023-07', endDate:'2023-08', current:false, description:'Conseil et vente en rayon sports collectifs, gestion des retours, encaissement. Objectifs de vente atteints à 95%.' },
    { id:'3', position:'Animateur BDE', company:'Lycée Faidherbe, Lille', startDate:'2022-09', endDate:'2024-01', current:false, description:'Organisation d\'événements (soirées, sorties, tournois sportifs). Gestion du budget de 1 500 €, communication sur les réseaux sociaux du lycée.' },
  ],
  [
    { id:'1', degree:'Terminale STMG — Spécialité Marketing', school:'Lycée Faidherbe, Lille', startDate:'2023-09', endDate:'2024-06' },
    { id:'2', degree:'Première STMG', school:'Lycée Faidherbe, Lille', startDate:'2022-09', endDate:'2023-06' },
    { id:'3', degree:'Brevet des Collèges (mention Très Bien)', school:'Collège Pasteur, Lille', startDate:'2018-09', endDate:'2022-06' },
  ],
  ['Vente & relation client', 'Réseaux sociaux', 'Pack Office', 'Gestion de caisse', 'Organisation d\'événements', 'PowerPoint'],
  [
    { id:'1', name:'Mini-entreprise — "Lily\'s Candles"', description:'Création et vente de bougies artisanales dans le cadre de l\'option management : business plan, production, vente sur marchés locaux.', link:'' },
  ],
  [{ id:'1', name:'PIX — Compétences numériques (Expert)', organization:'PIX', date:'2023-09' }],
  [{ id:'1', language:'Anglais', level:'Intermédiaire (B1)' }, { id:'2', language:'Espagnol', level:'Débutant (A2)' }]
)

/* ── Map id → données exemple ─────────────────────────────────────────────── */
const SAMPLE_CVS = {
  moderne:       CV_MODERNE,
  minimaliste:   CV_MINIMALISTE,
  alternance:    CV_ALTERNANCE,
  parcoursup:    CV_PARCOURSUP,
  etudiant:      CV_ETUDIANT,
  premieremploi: CV_PREMIEREMPLOI,
  lyceepro:      CV_LYCEEPRO,
  bts:           CV_BTS,
  stmg:          CV_STMG,
}

/* ── Catalogue ────────────────────────────────────────────────────────────── */
export const TEMPLATES = [
  { id: 'moderne',       name: 'Moderne',        tagline: 'Barre latérale sombre',     category: 'generaliste', badge: null,              num: '01' },
  { id: 'minimaliste',   name: 'Minimaliste',     tagline: 'Une colonne, épuré',        category: 'generaliste', badge: null,              num: '02' },
  { id: 'alternance',    name: 'CV Alternance',   tagline: 'Formation & projet pro',    category: 'alternance',  badge: 'Alternance',      num: '03' },
  { id: 'parcoursup',    name: 'CV Parcoursup',   tagline: 'Académique, bandeau bleu',  category: 'debutant',    badge: 'Lycéens',         num: '04' },
  { id: 'etudiant',      name: 'Job Étudiant',    tagline: 'Disponibilité en avant',    category: 'debutant',    badge: 'Étudiants',       num: '05' },
  { id: 'premieremploi', name: 'Premier Emploi',  tagline: 'Sidebar violet, structuré', category: 'debutant',    badge: 'Jeunes diplômés', num: '06' },
  { id: 'lyceepro',      name: 'Lycée Pro',       tagline: 'Clair et rassurant',        category: 'debutant',    badge: 'Lycée Pro',       num: '07' },
  { id: 'bts',           name: 'CV BTS',          tagline: 'Sidebar navy, structuré',   category: 'debutant',    badge: 'BTS',             num: '08' },
  { id: 'stmg',          name: 'CV STMG',         tagline: 'Business, deux colonnes',   category: 'debutant',    badge: 'STMG',            num: '09' },
]

const FILTERS = [
  { id: 'tous',        label: 'Tous',         count: 9 },
  { id: 'generaliste', label: 'Généralistes', count: 2 },
  { id: 'alternance',  label: 'Alternance',   count: 1 },
  { id: 'debutant',    label: 'Débutants',    count: 6 },
]

/* Les cartes restent parfaitement droites : l'aperçu du CV doit se lire
   comme le document final, sans inclinaison qui fausse la perception. */
const CARD_SHADOW = {
  rest:     '5px 5px 0 rgba(27,26,23,0.22)',
  hover:    '8px 8px 0 rgba(27,26,23,0.35)',
  selected: '8px 8px 0 rgba(232,67,30,0.6)',
}

/* ── Composant principal ──────────────────────────────────────────────────── */
export default function TemplateSelector({ selected, onSelect }) {
  const [filter, setFilter] = useState('tous')
  const visible = filter === 'tous' ? TEMPLATES : TEMPLATES.filter(t => t.category === filter)

  return (
    <div>
      {/* ── Filtres ── */}
      <div className="flex flex-wrap gap-2 mb-6">
        {FILTERS.map(f => {
          const active = filter === f.id
          return (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 transition-all duration-150 font-mono uppercase tracking-widest text-xs"
              style={active
                ? { background: '#2D2B27', color: '#FBF7EF', boxShadow: '3px 3px 0 rgba(232,67,30,0.6)', borderRadius: '7px', border: '1.5px solid transparent' }
                : { background: '#FBF7EF', color: '#4A463E', boxShadow: '2px 2px 0 rgba(27,26,23,0.2)', borderRadius: '7px', border: '1.5px solid #D5CFBE' }}
            >
              {f.label}
              <span className="font-mono text-[10px]">{f.count}</span>
            </button>
          )
        })}
      </div>

      {/* ── Grille responsive : cartes larges pour bien voir l'aperçu ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7 sm:gap-8 pb-2">
        {visible.map(t => (
          <TemplateCard
            key={t.id}
            template={t}
            isSelected={selected === t.id}
            onSelect={() => onSelect(t.id)}
          />
        ))}
      </div>

      {filter === 'debutant' && (
        <p className="mt-4 font-mono text-[10px] text-center uppercase tracking-widest text-ink-mid">
          Optimisés pour les profils avec peu ou pas d'expérience.
        </p>
      )}
      {filter === 'alternance' && (
        <p className="mt-4 font-mono text-[10px] text-center uppercase tracking-widest text-ink-mid">
          Conçu pour les étudiants en recherche d'alternance.
        </p>
      )}
    </div>
  )
}

/* ── Card ─────────────────────────────────────────────────────────────────── */
function TemplateCard({ template, isSelected, onSelect }) {
  const [hovered, setHovered] = useState(false)
  const [scale, setScale]     = useState(0.2)
  const previewRef            = useRef(null)
  const { id, name, tagline, badge, num } = template

  useEffect(() => {
    const el = previewRef.current
    if (!el) return
    const update = () => {
      const w = el.clientWidth
      if (w > 0) setScale(w / 794)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const TemplateComponent = templateMap[id]
  const sampleCV          = SAMPLE_CVS[id]
  const previewHeight     = Math.ceil(1123 * scale)

  /* Aucune rotation : seul un léger décalage marque le survol / la sélection. */
  const active      = isSelected || hovered
  const transform   = active ? 'translate(-2px,-2px)' : 'none'
  const boxShadow   = isSelected ? CARD_SHADOW.selected
    : hovered ? CARD_SHADOW.hover
    : CARD_SHADOW.rest
  const borderColor = isSelected ? '#E8431E' : 'rgba(27,26,23,0.18)'

  return (
    <button
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="relative text-left cursor-pointer bg-paper"
      style={{
        border: `1.5px solid ${borderColor}`,
        padding: '12px 12px 14px',
        borderRadius: '12px',
        transform,
        boxShadow,
        transition: 'transform .16s ease, box-shadow .16s ease',
        outline: 'none',
      }}
    >
      {/* Punaise */}
      <div
        className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full z-10"
        style={{ background: 'radial-gradient(circle at 35% 35%, #ff9b6b, #E8431E)', boxShadow: '0 2px 3px rgba(0,0,0,0.35)' }}
      />

      {/* Checkmark sélectionné */}
      {isSelected && (
        <div
          className="absolute top-2.5 right-2.5 w-6 h-6 flex items-center justify-center z-20 animate-pop rounded-full"
          style={{ background: '#E8431E', boxShadow: '0 2px 6px rgba(232,67,30,0.4)' }}
        >
          <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}

      {/* Badge */}
      {badge && !isSelected && (
        <div
          className="absolute top-3 left-3 z-20 font-mono text-[9px] uppercase tracking-wider px-2 py-1"
          style={{ background: '#FBF7EF', border: '1px solid rgba(27,26,23,0.3)', borderRadius: '4px', color: '#4A463E' }}
        >
          {badge}
        </div>
      )}

      {/* ── Aperçu live du vrai template ── */}
      <div
        ref={previewRef}
        style={{
          width: '100%',
          aspectRatio: '794/1123',
          border: '1px solid rgba(27,26,23,0.12)',
          borderRadius: '8px',
          background: '#fff',
          overflow: 'hidden',
          position: 'relative',
          marginBottom: '10px',
        }}
      >
        <div style={{ position: 'relative', width: '100%', height: `${previewHeight}px` }}>
          <div style={{
            position: 'absolute', top: 0, left: 0,
            width: '794px',
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            pointerEvents: 'none',
            userSelect: 'none',
          }}>
            {TemplateComponent && sampleCV && (
              <TemplateComponent
                cvData={sampleCV}
                fontScale={1}
                accentColor=""
                photoEnabled={false}
              />
            )}
          </div>
        </div>
      </div>

      {/* Méta */}
      <div className="flex items-end justify-between px-1 pt-0.5">
        <div className="min-w-0 flex-1 pr-2">
          <div className="font-display uppercase text-ink truncate" style={{ fontSize: '20px', lineHeight: 1.05 }}>{name}</div>
          <div className="font-mono uppercase tracking-wider text-ink-soft mt-1.5 leading-tight truncate" style={{ fontSize: '10px' }}>{tagline}</div>
        </div>
        <div className="font-mono text-ink-mid flex-shrink-0" style={{ fontSize: '12px' }}>{num}</div>
      </div>

      {/* CTA slide-up au hover */}
      <div
        className="absolute left-3 right-3 bottom-3 flex items-center justify-center gap-2 font-display uppercase text-white transition-all duration-150 pointer-events-none"
        style={{
          background: '#E8431E',
          padding: '11px 8px',
          fontSize: '15px',
          letterSpacing: '0.03em',
          borderRadius: '8px',
          boxShadow: '0 3px 10px rgba(232,67,30,0.4)',
          opacity: hovered && !isSelected ? 1 : 0,
          transform: hovered && !isSelected ? 'translateY(0)' : 'translateY(10px)',
        }}
      >
        Choisir →
      </div>
    </button>
  )
}
