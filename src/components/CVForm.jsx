/* ─── CVForm ──────────────────────────────────────────────────────────────────
   Layout deux colonnes desktop.
   Design : palette beige/orange, typo Nunito, boutons Duolingo pressables.
─────────────────────────────────────────────────────────────────────────── */
import { useRef, useState, useEffect } from 'react'
import TemplateSelector from './TemplateSelector'
import PersonalInfo     from './sections/PersonalInfo'
import Summary          from './sections/Summary'
import Experience       from './sections/Experience'
import Education        from './sections/Education'
import Skills           from './sections/Skills'
import Projects         from './sections/Projects'
import Certifications   from './sections/Certifications'
import Languages        from './sections/Languages'
import LivePreviewPanel  from './LivePreviewPanel'
import Footer            from './Footer'
import CVProgressBar     from './CVProgressBar'
import CVStyleControls   from './CVStyleControls'
import AntMascot         from './AntMascot'

export default function CVForm({ cvData, updateSection, template, setTemplate, onPreview, onNavigate, accentColor, setAccentColor, fontScale, setFontScale }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef       = useRef(null)
  const formAnchorRef = useRef(null)

  /* Fermer le menu si clic en dehors */
  useEffect(() => {
    const handler = e => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  /* Sélection de modèle → scroll vers le formulaire */
  const handleTemplateSelect = id => {
    setTemplate(id)
    requestAnimationFrame(() => {
      formAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const navigate = page => { setMenuOpen(false); onNavigate(page) }

  return (
    <div className="h-screen flex flex-col bg-cream">

      {/* ══ HEADER ══════════════════════════════════════════════════
          Fond parchemin, logo espresso, CTA orange pressable.
          Évoque un outil pro mais chaleureux — Duolingo du CV.
      ══════════════════════════════════════════════════════════════ */}
      <header className="flex-shrink-0 z-50 bg-parchment border-b border-warmtan shadow-soft">
        <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-3">

          {/* Logo — cliquable pour revenir à l'accueil */}
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2.5 text-left hover:opacity-80 transition-opacity duration-150"
            aria-label="Retour à l'accueil"
          >
            <img
              src="/ant.svg"
              alt="Mascotte Premier CV"
              className="w-11 h-11 flex-shrink-0"
              draggable="false"
            />
            <div>
              <h1 className="text-[15px] font-extrabold text-walnut leading-none tracking-tight">Premier CV</h1>
              <p className="text-xs text-driftwood mt-0.5 hidden sm:block font-medium">Remplis, prévisualise, télécharge</p>
            </div>
          </button>

          {/* Actions droite */}
          <div className="flex items-center gap-2">

            {/* CTA principal — orange pressable */}
            <button onClick={onPreview} className="btn-primary text-[13px] sm:text-sm px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span className="hidden sm:inline">Télécharger le PDF</span>
              <span className="sm:hidden font-extrabold">PDF</span>
            </button>

            {/* Menu hamburger */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen(o => !o)}
                aria-label="Menu"
                aria-expanded={menuOpen}
                className={`btn-icon ${menuOpen ? 'active' : ''}`}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              {/* Dropdown */}
              {menuOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-parchment border border-warmtan rounded-2xl shadow-card overflow-hidden z-50">
                  <div className="px-4 py-2.5 border-b border-warmtan">
                    <p className="text-[10px] font-bold text-driftwood uppercase tracking-wider">Navigation</p>
                  </div>
                  <div className="py-1">
                    <MenuLink icon="💡" label="Conseils CV"       sub="Guide pour débutants"    onClick={() => navigate('tips')} />
                    <MenuLink icon="❓" label="FAQ"               sub="Questions fréquentes"    onClick={() => navigate('faq')} />
                    <MenuLink icon="⚖️" label="Mentions légales"  sub="Éditeur & hébergeur"    onClick={() => navigate('legal')} />
                    <MenuLink icon="🔒" label="Confidentialité"   sub="Données & cookies"      onClick={() => navigate('privacy')} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ══ PROGRESSION ════════════════════════════════════════════ */}
      <CVProgressBar cvData={cvData} />

      {/* ══ PERSONNALISATION DU STYLE ══════════════════════════════ */}
      <CVStyleControls
        accentColor={accentColor}
        fontScale={fontScale}
        onColorChange={setAccentColor}
        onFontScaleChange={setFontScale}
      />

      {/* ══ CORPS : deux colonnes ══════════════════════════════════ */}
      <div className="flex-1 flex overflow-hidden">

        {/* Colonne gauche : formulaire */}
        <div className="cv-form-area flex-1 overflow-y-auto bg-cream custom-scroll">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">

            {/* Sélecteur de modèle */}
            <section>
              <SectionHeader icon="🎨" title="Choisis ton modèle" />
              <TemplateSelector selected={template} onSelect={handleTemplateSelect} />
            </section>

            {/* Ancre de défilement */}
            <div ref={formAnchorRef} style={{ scrollMarginTop: '16px' }} />

            <PersonalInfo   data={cvData.personal}       onChange={v => updateSection('personal',       v)} />
            <Summary        data={cvData.summary}         onChange={v => updateSection('summary',         v)} />
            <Experience     data={cvData.experience}      onChange={v => updateSection('experience',      v)} />
            <Education      data={cvData.education}       onChange={v => updateSection('education',       v)} />
            <Skills         data={cvData.skills}          onChange={v => updateSection('skills',          v)} />
            <Projects       data={cvData.projects}        onChange={v => updateSection('projects',        v)} />
            <Certifications data={cvData.certifications}  onChange={v => updateSection('certifications',  v)} />
            <Languages      data={cvData.languages}       onChange={v => updateSection('languages',       v)} />

            {/* CTA du bas — grand, orange pressable */}
            <div className="flex justify-center pt-4">
              <button onClick={onPreview} className="btn-primary text-base px-10 py-4 rounded-2xl gap-3">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Télécharger mon CV en PDF
              </button>
            </div>

            <Footer onNavigate={onNavigate} />
          </div>
        </div>

        {/* Colonne droite : aperçu live (desktop xl+) */}
        <div className="hidden xl:flex xl:flex-col border-l border-warmtan xl:w-[480px] 2xl:w-[540px] flex-shrink-0">
          <LivePreviewPanel cvData={cvData} template={template} accentColor={accentColor} fontScale={fontScale} />
        </div>
      </div>

      {/* Mascotte Fourmix — position fixe, ne perturbe pas le layout */}
      <AntMascot cvData={cvData} />
    </div>
  )
}

/* ── Item du menu hamburger ───────────────────────────────────────────────── */
function MenuLink({ icon, label, sub, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-warmbeige transition-colors duration-150 group"
    >
      <span className="text-base flex-shrink-0">{icon}</span>
      <div>
        <p className="text-sm font-bold text-walnut group-hover:text-rust transition-colors duration-150 leading-none">
          {label}
        </p>
        <p className="text-xs text-driftwood mt-0.5">{sub}</p>
      </div>
    </button>
  )
}

/* ── En-tête de section ───────────────────────────────────────────────────── */
function SectionHeader({ icon, title }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <span className="text-xl">{icon}</span>
      <h2 className="text-lg font-extrabold text-walnut tracking-tight">{title}</h2>
    </div>
  )
}
