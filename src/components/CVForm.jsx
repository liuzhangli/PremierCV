import TemplateSelector from './TemplateSelector'
import PersonalInfo from './sections/PersonalInfo'
import Summary from './sections/Summary'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Certifications from './sections/Certifications'
import Languages from './sections/Languages'

export default function CVForm({ cvData, updateSection, template, setTemplate, onPreview }) {
  return (
    <div className="min-h-screen">
      {/* Sticky header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-xl flex items-center justify-center shadow-md shadow-indigo-200">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900 leading-none">Générateur de CV</h1>
              <p className="text-xs text-gray-400 mt-0.5">Créez votre CV professionnel</p>
            </div>
          </div>
          <button
            onClick={onPreview}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-indigo-200 transition-all duration-200 hover:shadow-lg hover:shadow-indigo-300 active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Prévisualiser mon CV
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Template selector */}
        <section>
          <SectionHeader icon="🎨" title="Choisissez votre modèle" />
          <TemplateSelector selected={template} onSelect={setTemplate} />
        </section>

        {/* Informations personnelles */}
        <PersonalInfo
          data={cvData.personal}
          onChange={v => updateSection('personal', v)}
        />

        {/* Résumé professionnel */}
        <Summary
          data={cvData.summary}
          onChange={v => updateSection('summary', v)}
        />

        {/* Expérience professionnelle */}
        <Experience
          data={cvData.experience}
          onChange={v => updateSection('experience', v)}
        />

        {/* Formation */}
        <Education
          data={cvData.education}
          onChange={v => updateSection('education', v)}
        />

        {/* Compétences */}
        <Skills
          data={cvData.skills}
          onChange={v => updateSection('skills', v)}
        />

        {/* Projets */}
        <Projects
          data={cvData.projects}
          onChange={v => updateSection('projects', v)}
        />

        {/* Certifications */}
        <Certifications
          data={cvData.certifications}
          onChange={v => updateSection('certifications', v)}
        />

        {/* Langues */}
        <Languages
          data={cvData.languages}
          onChange={v => updateSection('languages', v)}
        />

        {/* Bottom CTA */}
        <div className="flex justify-center pt-2 pb-10">
          <button
            onClick={onPreview}
            className="flex items-center gap-3 px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base rounded-2xl shadow-xl shadow-indigo-200 transition-all duration-200 hover:shadow-2xl hover:shadow-indigo-300 active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Prévisualiser mon CV
          </button>
        </div>
      </main>
    </div>
  )
}

function SectionHeader({ icon, title }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <span className="text-xl">{icon}</span>
      <h2 className="text-lg font-bold text-gray-800">{title}</h2>
    </div>
  )
}
