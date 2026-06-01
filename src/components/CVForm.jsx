/* ─── CVForm ──────────────────────────────────────────────────────────────────
   Mise en page deux colonnes sur desktop :
   • Gauche  : formulaire scrollable (template selector + sections)
   • Droite  : aperçu live du CV (hidden sur mobile)
─────────────────────────────────────────────────────────────────────────── */
import TemplateSelector from './TemplateSelector'
import PersonalInfo     from './sections/PersonalInfo'
import Summary          from './sections/Summary'
import Experience       from './sections/Experience'
import Education        from './sections/Education'
import Skills           from './sections/Skills'
import Projects         from './sections/Projects'
import Certifications   from './sections/Certifications'
import Languages        from './sections/Languages'
import LivePreviewPanel from './LivePreviewPanel'

export default function CVForm({ cvData, updateSection, template, setTemplate, onPreview }) {
  return (
    <div className="h-screen flex flex-col bg-white">

      {/* ── Header sticky ──────────────────────────────────────── */}
      <header className="flex-shrink-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-800 rounded-xl flex items-center justify-center shadow-md shadow-blue-200 flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900 leading-none">Générateur de CV</h1>
              <p className="text-xs text-gray-400 mt-0.5 hidden sm:block">Remplissez, prévisualisez, téléchargez</p>
            </div>
          </div>

          {/* CTA télécharger PDF */}
          <button
            onClick={onPreview}
            className="flex items-center gap-2 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-xl shadow-md shadow-blue-200 transition-all duration-200 hover:shadow-lg hover:shadow-blue-300 active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span className="hidden sm:inline">Télécharger le PDF</span>
            <span className="sm:hidden">PDF</span>
          </button>
        </div>
      </header>

      {/* ── Corps : deux colonnes ───────────────────────────────── */}
      <div className="flex-1 flex overflow-hidden">

        {/* ── Colonne gauche : formulaire ─────────────────────── */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">

            {/* Sélecteur de modèle */}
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

            {/* CTA du bas */}
            <div className="flex justify-center pt-2 pb-10">
              <button
                onClick={onPreview}
                className="flex items-center gap-3 px-10 py-4 bg-blue-700 hover:bg-blue-800 text-white font-bold text-base rounded-2xl shadow-xl shadow-blue-200 transition-all duration-200 hover:shadow-2xl hover:shadow-blue-300 active:scale-95"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Télécharger mon CV en PDF
              </button>
            </div>
          </div>
        </div>

        {/* ── Colonne droite : aperçu live (desktop uniquement) ── */}
        <div className="hidden xl:flex xl:flex-col border-l border-gray-200 xl:w-[480px] 2xl:w-[540px] flex-shrink-0">
          <LivePreviewPanel cvData={cvData} template={template} />
        </div>
      </div>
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
