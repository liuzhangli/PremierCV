import { Analytics }   from '@vercel/analytics/react'
import { useState }    from 'react'
import CVForm          from './components/CVForm'
import CVPreview       from './components/CVPreview'
import FAQPage         from './components/FAQPage'
import LegalPage       from './components/LegalPage'
import PrivacyPage     from './components/PrivacyPage'
import TipsPage        from './components/TipsPage'
import LandingPage     from './components/LandingPage'
import { createId }    from './utils/helpers'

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

// Vues possibles : 'landing' | 'form' | 'preview' | 'tips' | 'faq' | 'legal' | 'privacy'
export default function App() {
  const [cvData,      setCvData]      = useState(defaultData)
  const [template,    setTemplate]    = useState('moderne')
  const [view,        setView]        = useState('landing')
  const [accentColor, setAccentColor] = useState('')   // '' = chaque template garde sa couleur par défaut
  const [fontScale,   setFontScale]   = useState(1.0)  // 0.88 | 1.0 | 1.12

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

      {import.meta.env.PROD && <Analytics />}
    </div>
  )
}
