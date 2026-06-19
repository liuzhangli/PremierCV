import { Routes, Route, useLocation } from 'react-router-dom'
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
  },
  summary: '',
  experience: [
    {
      id: createId(),
      position: '',
      company: '',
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
      startDate: '',
      endDate: '',
    },
  ],
  skills: [],
  projects: [
    {
      id: createId(),
      name: '',
      description: '',
      link: '',
    },
  ],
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
function CVGeneratorApp({ startView = 'landing' }) {
  const [cvData,      setCvData]      = useState(defaultData)
  const [template,    setTemplate]    = useState('moderne')
  const [view,        setView]        = useState(startView)
  const [accentColor, setAccentColor] = useState('')
  const [fontScale,   setFontScale]   = useState(1.0)

  const updateSection = (section, value) =>
    setCvData(prev => ({ ...prev, [section]: value }))

  return (
    <div className="min-h-screen bg-cream font-nunito">

      {view === 'form' && (
        <CVForm
          cvData={cvData}
          updateSection={updateSection}
          template={template}
          setTemplate={setTemplate}
          onPreview={() => setView('preview')}
          onNavigate={setView}
          accentColor={accentColor}
          setAccentColor={setAccentColor}
          fontScale={fontScale}
          setFontScale={setFontScale}
        />
      )}

      {view === 'preview' && (
        <CVPreview
          cvData={cvData}
          template={template}
          onBack={() => setView('form')}
          accentColor={accentColor}
          fontScale={fontScale}
        />
      )}

      {view === 'landing' && <LandingPage  onNavigate={setView} />}
      {view === 'tips'    && <TipsPage    onBack={() => setView('form')} />}
      {view === 'faq'     && <FAQPage     onBack={() => setView('form')} />}
      {view === 'legal'   && <LegalPage   onBack={() => setView('form')} />}
      {view === 'privacy' && <PrivacyPage onBack={() => setView('form')} />}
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
        <Route path="/creer-mon-cv" element={<CVGeneratorApp startView="form" />} />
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
