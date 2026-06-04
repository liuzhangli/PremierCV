import { Analytics }   from '@vercel/analytics/react'
import { useState }    from 'react'
import CVForm          from './components/CVForm'
import CVPreview       from './components/CVPreview'
import FAQPage         from './components/FAQPage'
import LegalPage       from './components/LegalPage'
import PrivacyPage     from './components/PrivacyPage'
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

// Vues possibles : 'form' | 'preview' | 'faq' | 'legal' | 'privacy'
export default function App() {
  const [cvData,   setCvData]   = useState(defaultData)
  const [template, setTemplate] = useState('moderne')
  const [view,     setView]     = useState('form')

  const updateSection = (section, value) =>
    setCvData(prev => ({ ...prev, [section]: value }))

  return (
    <div className="min-h-screen bg-gray-50 font-inter">

      {view === 'form' && (
        <CVForm
          cvData={cvData}
          updateSection={updateSection}
          template={template}
          setTemplate={setTemplate}
          onPreview={() => setView('preview')}
          onNavigate={setView}
        />
      )}

      {view === 'preview' && (
        <CVPreview
          cvData={cvData}
          template={template}
          onBack={() => setView('form')}
        />
      )}

      {view === 'faq'     && <FAQPage     onBack={() => setView('form')} />}
      {view === 'legal'   && <LegalPage   onBack={() => setView('form')} />}
      {view === 'privacy' && <PrivacyPage onBack={() => setView('form')} />}

      {import.meta.env.PROD && <Analytics />}
    </div>
  )
}
