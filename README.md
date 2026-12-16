# PremierCV

PremierCV is a free browser-based CV builder designed for students and first-time job seekers.

The application helps users create a professional CV through a simple form, preview it in real time, and download it as a PDF.

**Live demo:** [premiercv.fr](https://premiercv.fr)

## Features

- 9 profile-specific CV templates
- 3 main visual layouts: modern, minimalist, and dynamic
- Step-by-step CV form
- Live A4 preview
- Repeatable sections for education, experience, projects, and certifications
- Skills entered as individual tags
- One-click PDF export
- No account required
- Client-side data processing

## Tech stack

- React 18
- Vite 5
- Tailwind CSS 3
- html2pdf.js
- JavaScript
- Google Fonts

## Privacy

PremierCV runs entirely in the browser. No account is required, and no CV data is sent to a backend or stored in a database.

## Getting started

### Requirements

- Node.js 18 or later
- npm 9 or later

### Installation

```bash
git clone https://github.com/liuzhangli/PremierCV.git
cd PremierCV
npm install
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
├── components/
│   ├── CVForm.jsx
│   ├── CVPreview.jsx
│   ├── TemplateSelector.jsx
│   └── sections/
├── templates/
├── utils/
├── App.jsx
├── index.css
└── main.jsx
```

## Project status

PremierCV is deployed and available at [premiercv.fr](https://premiercv.fr).

This project was built as a portfolio project to explore frontend development, user workflows, document generation, and product design.

## License

This repository is shared for portfolio and demonstration purposes.
