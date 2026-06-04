/* ─── CVForm ──────────────────────────────────────────────────────────────────
   Mise en page deux colonnes sur desktop :
   • Gauche  : formulaire scrollable (template selector + sections)
   • Droite  : aperçu live du CV (hidden sur mobile)

   Direction visuelle :
   • Header + barre d'avantages = bloc "bleu nuit" (slate-900)
   • Corps formulaire = ardoise doux (slate-50)
   • CTA principal = ambre (#FBBF24) — lisible, énergique, gamifié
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
import LivePreviewPanel from './LivePreviewPanel'
import Footer           from './Footer'
import CVProgressBar    from './CVProgressBar'

export default function CVForm({ cvData, updateSection, template, setTemplate, onPreview, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef       = useRef(null)
  const formAnchorRef = useRef(null)

  /* ── Fermer le menu si clic en dehors ─────────────────────── */
  useEffect(() => {
    const handler = e => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  /* ── Sélection de modèle → défilement vers le formulaire ──── */
  const handleTemplateSelect = id => {
    setTemplate(id)
    requestAnimationFrame(() => {
      formAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  /* ── Navigation via le menu hamburger ─────────────────────── */
  const navigate = page => {
    setMenuOpen(false)
    onNavigate(page)
  }

  return (
    <div className="h-screen flex flex-col">

      {/* ══ ZONE SOMBRE : header + barre d'avantages ═══════════ */}

      {/* ── Header sticky dark navy ────────────────────────────── */}
      <header className="flex-shrink-0 z-50 bg-slate-900 border-b border-slate-800">
        <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-4">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-white leading-none">Premier CV</h1>
              <p className="text-xs text-slate-400 mt-0.5 hidden sm:block">Remplissez, prévisualisez, téléchargez</p>
            </div>
          </div>

          {/* Actions droite */}
          <div className="flex items-center gap-2">

            {/* CTA télécharger PDF — ambre, shimmer au survol */}
            <button
              onClick={onPreview}
              className="btn-shine flex items-center gap-2 px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-900 text-sm font-bold rounded-xl shadow-md shadow-amber-900/20 transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span className="hidden sm:inline">Télécharger le PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>

            {/* ── Menu hamburger ──────────────────────────────── */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen(o => !o)}
                aria-label="Menu"
                className={`w-9 h-9 flex items-center justify-center rounded-xl border transition-all duration-200 ${
                  menuOpen
                    ? 'bg-slate-700 border-slate-600 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              {/* Dropdown (reste blanc — overlay sur fond clair) */}
              {menuOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-200 rounded-2xl shadow-xl shadow-black/10 overflow-hidden z-50">
                  <div className="px-3 py-2 border-b border-gray-100">
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Navigation</p>
                  </div>
                  <div className="py-1">
                    <MenuLink
                      icon={
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      }
                      label="FAQ"
                      sub="Questions fréquentes"
                      onClick={() => navigate('faq')}
                    />
                    <MenuLink
                      icon={
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                        </svg>
                      }
                      label="Mentions légales"
                      sub="Éditeur & hébergeur"
                      onClick={() => navigate('legal')}
                    />
                    <MenuLink
                      icon={
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      }
                      label="Confidentialité"
                      sub="Données & cookies"
                      onClick={() => navigate('privacy')}
                    />
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* ── Barre d'avantages (continuation du bloc sombre) ────── */}
      {/* Choix design : rester dans le même bloc nuit que le header */}
      {/* crée une "hero zone" continue avant le passage au contenu */}
      <BenefitsBar />

      {/* ══ ZONE CLAIRE : progression + formulaire ══════════════ */}

      {/* ── Barre de progression ────────────────────────────────── */}
      <CVProgressBar cvData={cvData} />

      {/* ── Corps : deux colonnes ───────────────────────────────── */}
      <div className="flex-1 flex overflow-hidden">

        {/* ── Colonne gauche : formulaire ─────────────────────── */}
        <div className="flex-1 overflow-y-auto bg-slate-50 custom-scroll">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">

            {/* Sélecteur de modèle */}
            <section>
              <SectionHeader icon="🎨" title="Choisissez votre modèle" />
              <TemplateSelector selected={template} onSelect={handleTemplateSelect} />
            </section>

            {/* ── Ancre de défilement : cliquer sur un modèle ici ── */}
            <div ref={formAnchorRef} style={{ scrollMarginTop: '16px' }} />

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

            {/* CTA du bas — grand, ambre, shimmer */}
            <div className="flex justify-center pt-2">
              <button
                onClick={onPreview}
                className="btn-shine flex items-center gap-3 px-10 py-4 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-base rounded-2xl shadow-xl shadow-amber-200 transition-all duration-200 hover:shadow-amber-glow hover:scale-105 active:scale-95"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Télécharger mon CV en PDF
              </button>
            </div>

            {/* Footer */}
            <Footer onNavigate={onNavigate} />
          </div>
        </div>

        {/* ── Colonne droite : aperçu live (desktop uniquement) ── */}
        <div className="hidden xl:flex xl:flex-col border-l border-slate-200 xl:w-[480px] 2xl:w-[540px] flex-shrink-0">
          <LivePreviewPanel cvData={cvData} template={template} />
        </div>
      </div>
    </div>
  )
}

/* ── Barre d'avantages ──────────────────────────────────────────────────────
   Continuation visuelle du header sombre : rassure l'utilisateur sur les
   bénéfices clés (gratuit, sans compte, PDF immédiat) avant qu'il commence.
─────────────────────────────────────────────────────────────────────────── */
function BenefitsBar() {
  const items = [
    { emoji: '✓', text: '100% gratuit' },
    { emoji: '✓', text: 'Sans inscription' },
    { emoji: '✓', text: 'PDF en un clic' },
    { emoji: '✓', text: '9 modèles adaptés' },
  ]
  return (
    <div className="flex-shrink-0 bg-slate-900 border-b border-slate-800/60 px-4 sm:px-6 py-2">
      <div className="max-w-2xl mx-auto xl:max-w-none flex items-center gap-x-4 gap-y-1 flex-wrap">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-1.5">
            <span className="text-amber-400 text-xs font-bold">{item.emoji}</span>
            <span className="text-xs font-semibold text-amber-400">{item.text}</span>
            {i < items.length - 1 && (
              <span className="text-slate-700 text-xs ml-2 hidden sm:inline">·</span>
            )}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ── Item du menu hamburger ─────────────────────────────────────────────────── */
function MenuLink({ icon, label, sub, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-gray-50 transition-colors duration-150 group"
    >
      <span className="text-gray-400 group-hover:text-blue-700 transition-colors duration-150 flex-shrink-0">
        {icon}
      </span>
      <div>
        <p className="text-sm font-medium text-gray-800 group-hover:text-blue-700 transition-colors duration-150 leading-none">
          {label}
        </p>
        <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
      </div>
    </button>
  )
}

/* ── En-tête de section ─────────────────────────────────────────────────────── */
function SectionHeader({ icon, title }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <span className="text-xl">{icon}</span>
      <h2 className="text-lg font-bold text-slate-800">{title}</h2>
    </div>
  )
}
