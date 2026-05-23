# 📄 Générateur de CV — Portfolio Project

Application web de création de CV en ligne, développée avec **React + Vite + Tailwind CSS**.  
Remplissez le formulaire, prévisualisez votre CV en temps réel, et téléchargez-le en PDF d'un clic.

---

## ✨ Fonctionnalités

- **3 modèles de CV distincts** — Moderne, Minimaliste, Dynamique
- **Formulaire complet** — infos personnelles, résumé, expériences, formations, compétences, projets, certifications, langues
- **Entrées répétables** — ajoutez / supprimez autant d'expériences, formations, etc. que vous voulez
- **Saisie de compétences par tags** — ajoutez chaque compétence individuellement
- **Prévisualisation en direct** — aperçu fidèle du CV au format A4
- **Export PDF** — téléchargement via `html2pdf.js`, format A4, haute qualité
- **100 % client-side** — aucun backend, aucune base de données, aucune donnée quittant votre navigateur

---

## 🚀 Lancer le projet en local

### Prérequis

- [Node.js](https://nodejs.org/) ≥ 18.x
- npm ≥ 9.x (inclus avec Node.js)

### Installation

```bash
# 1. Cloner ou télécharger le projet
cd cv-generateur

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur de développement
npm run dev
```

L'application sera disponible sur **http://localhost:5173**

### Build de production

```bash
npm run build
# Les fichiers compilés sont dans le dossier /dist
npm run preview   # pour tester le build localement
```

---

## 🗂 Structure du projet

```
src/
├── App.jsx                        # Composant racine, gestion d'état global
├── main.jsx                       # Point d'entrée React
├── index.css                      # Directives Tailwind + styles globaux
├── utils/
│   └── helpers.js                 # Fonctions utilitaires (génération d'ID)
├── components/
│   ├── CVForm.jsx                 # Formulaire principal
│   ├── CVPreview.jsx              # Page de prévisualisation + export PDF
│   ├── TemplateSelector.jsx       # Sélecteur de modèle (3 cartes)
│   └── sections/
│       ├── SectionCard.jsx        # Wrapper de carte partagé
│       ├── PersonalInfo.jsx       # Informations personnelles
│       ├── Summary.jsx            # Résumé professionnel
│       ├── Experience.jsx         # Expériences (répétables)
│       ├── Education.jsx          # Formations (répétables)
│       ├── Skills.jsx             # Compétences (tags)
│       ├── Projects.jsx           # Projets (répétables)
│       ├── Certifications.jsx     # Certifications (répétables)
│       └── Languages.jsx          # Langues (répétables)
└── templates/
    ├── ModerneTemplate.jsx        # Modèle deux colonnes, barre latérale indigo
    ├── MinimalisteTemplate.jsx    # Modèle une colonne, épuré et typographique
    └── DynamiqueTemplate.jsx      # Modèle en-tête dégradé, style carte
```

---

## 🛠 Stack technique

| Outil | Rôle |
|---|---|
| [React 18](https://react.dev/) | UI, composants fonctionnels, hooks |
| [Vite 5](https://vitejs.dev/) | Bundler & serveur de développement |
| [Tailwind CSS 3](https://tailwindcss.com/) | Styles utilitaires |
| [html2pdf.js](https://ekoopmans.github.io/html2pdf.js/) | Export PDF côté client (via CDN) |
| [Google Fonts](https://fonts.google.com/) | Polices Inter & Poppins |

---

## 📐 Modèles disponibles

| Modèle | Description | Accent |
|---|---|---|
| **Moderne** | Deux colonnes, barre latérale sombre | Indigo profond |
| **Minimaliste** | Une colonne, lignes épurées, typographie forte | Slate / Charbon |
| **Dynamique** | En-tête dégradé, sections en cartes | Teal → Violet |

---

## 📄 Licence

Projet open-source libre d'utilisation — portfolio / showcase.
