import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { Analytics }   from '@vercel/analytics/react'
import { useState, useEffect } from 'react'
import CVForm          from './components/CVForm'
import CVPreview       from './components/CVPreview'
import FAQPage         from './components/FAQPage'
import LegalPage       from './components/LegalPage'
import PrivacyPage     from './components/PrivacyPage'
import TipsPage        from './components/TipsPage'
import LandingPage     from './components/LandingPage'
import SEOPage         from './pages/SEOPage'
import ExemplesPage    from './pages/ExemplesPage'
import { createId }    from './utils/helpers'
import { mergeParsedData } from './utils/cvParser'
import { SEO_PAGES }   from './data/seoPages'

const defaultData = {
  personal: {
    firstName: '',
    lastName: '',
    title: '',
    email: '',
    phone: '',
    city: '',
    linkedin: '',
    photo: null,
    photoEnabled: false,
  },
  summary: '',
  qualities: ['Autonomie', 'Rigueur', "Esprit d'équipe", 'Curiosité', 'Adaptabilité'],
  experience: [
    {
      id: createId(),
      position: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    },
  ],
  education: [
    {
      id: createId(),
      degree: '',
      school: '',
      location: '',
      startDate: '',
      endDate: '',
      description: '',
    },
  ],
  skills: [],
  projects: [
    {
      id: createId(),
      name: '',
      role: '',
      location: '',
      description: '',
      link: '',
    },
  ],
  extracurricular: [
    {
      id: createId(),
      role: '',
      organization: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    },
  ],
  /* Sections libres : l'utilisateur nomme la rubrique et dispose de tous les
     champs possibles (titre, sous-titre, lieu, dates, description, lien). */
  custom: [],
  certifications: [
    {
      id: createId(),
      name: '',
      organization: '',
      date: '',
    },
  ],
  languages: [
    {
      id: createId(),
      language: '',
      level: 'Courant',
    },
  ],
}

/* Scroll to top on route change */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

/* ── CV Generator state machine ─────────────────────────────────────────── */
function CVGeneratorApp() {
  const [cvData,       setCvData]       = useState(defaultData)
  const [template,     setTemplate]     = useState('moderne')
  const [accentColor,  setAccentColor]  = useState('')
  const [fontScale,    setFontScale]    = useState(1.0)
  const [bulletStyle,  setBulletStyle]  = useState('disc')
  const [sectionOrder, setSectionOrder] = useState([
    'summary', 'experience', 'education', 'skills', 'qualities',
    'projects', 'extracurricular', 'certifications', 'languages', 'custom',
  ])
  /* Le modèle a-t-il déjà été choisi au moins une fois ? Sert uniquement à
     savoir s'il faut mettre en évidence la carte courante dans le sélecteur. */
  const [everChosen, setEverChosen] = useState(false)

  /* ── Étapes = vraies URL, pour que le bouton « retour » du navigateur marche ──
       /               → page d'accueil
       /creer-mon-cv           → choix du modèle
       /creer-mon-cv/editeur   → saisie des informations
       /creer-mon-cv/apercu    → aperçu / téléchargement PDF
     Une seule instance reste montée (route « /creer-mon-cv/* »), donc les
     données saisies survivent aux allers-retours entre les étapes.

     L'écran affiché est déduit de l'URL, jamais d'un état local : React Router
     réutilise la même instance entre « / » et « /creer-mon-cv/* » (même type de
     composant), donc un état « view » resterait bloqué sur l'écran précédent. */
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const inCreator = pathname.startsWith('/creer-mon-cv')
  const step = pathname.includes('/creer-mon-cv/apercu')  ? 'apercu'
             : pathname.includes('/creer-mon-cv/editeur') ? 'editeur'
             : 'choix'

  /* Pages d'information, superposées à l'écran courant. */
  const [infoPage, setInfoPage] = useState(null)

  const selectTemplate = id => {
    setTemplate(id)
    setEverChosen(true)
    navigate('/creer-mon-cv/editeur')
  }

  const handleNavigate = target => {
    if (target === 'form' || target === 'landing') {
      setInfoPage(null)
      navigate(target === 'form' ? '/creer-mon-cv' : '/')
      return
    }
    setInfoPage(target)
  }

  const updateSection = (section, value) =>
    setCvData(prev => ({ ...prev, [section]: value }))

  /* Import d'un ancien CV : ne remplace que les sections effectivement détectées */
  const applyImport = parsed =>
    setCvData(prev => mergeParsedData(prev, parsed))

  return (
    <div className="min-h-screen bg-cream font-nunito">

      {!infoPage && inCreator && step !== 'apercu' && (
        <CVForm
          cvData={cvData}
          updateSection={updateSection}
          template={template}
          onSelectTemplate={selectTemplate}
          onChangeTemplate={() => navigate('/creer-mon-cv')}
          onPreview={() => navigate('/creer-mon-cv/apercu')}
          onNavigate={handleNavigate}
          accentColor={accentColor}
          setAccentColor={setAccentColor}
          fontScale={fontScale}
          setFontScale={setFontScale}
          bulletStyle={bulletStyle}
          setBulletStyle={setBulletStyle}
          sectionOrder={sectionOrder}
          setSectionOrder={setSectionOrder}
          onImport={applyImport}
          templateChosen={step === 'editeur'}
          highlightSelected={everChosen}
        />
      )}

      {!infoPage && inCreator && step === 'apercu' && (
        <CVPreview
          cvData={cvData}
          template={template}
          onTemplateChange={setTemplate}
          onBack={() => navigate('/creer-mon-cv/editeur')}
          accentColor={accentColor}
          fontScale={fontScale}
          onFontScaleChange={setFontScale}
          bulletStyle={bulletStyle}
          photoEnabled={cvData.personal.photoEnabled}
          sectionOrder={sectionOrder}
        />
      )}

      {!infoPage && !inCreator && <LandingPage onNavigate={handleNavigate} />}

      {/* Retour = on referme la page d'info et on retrouve l'écran de l'URL */}
      {infoPage === 'tips'    && <TipsPage    onBack={() => setInfoPage(null)} />}
      {infoPage === 'faq'     && <FAQPage     onBack={() => setInfoPage(null)} />}
      {infoPage === 'legal'   && <LegalPage   onBack={() => setInfoPage(null)} />}
      {infoPage === 'privacy' && <PrivacyPage onBack={() => setInfoPage(null)} />}
    </div>
  )
}

/* ── Router ─────────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<CVGeneratorApp />} />
        {/* « /* » : une seule instance monte pour les 3 étapes du créateur,
            l'URL change mais l'état du CV est conservé. */}
        <Route path="/creer-mon-cv/*" element={<CVGeneratorApp />} />
        {SEO_PAGES.map(p => (
          <Route key={p.slug} path={`/${p.slug}`} element={<SEOPage data={p} />} />
        ))}
        <Route path="/exemples-cv" element={<ExemplesPage />} />
        <Route path="*" element={<CVGeneratorApp />} />
      </Routes>
      {import.meta.env.PROD && <Analytics />}
    </>
  )
}
