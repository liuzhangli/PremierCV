/* ─── TemplateSelector ───────────────────────────────────────────────────────
   Grille de templates avec filtres pill-style et miniatures live.
   Design beige/orange cohérent avec le reste du formulaire.
─────────────────────────────────────────────────────────────────────────── */
import { useState, useRef, useEffect } from 'react'

import ModerneTemplate       from '../templates/ModerneTemplate'
import MinimalisteTemplate   from '../templates/MinimalisteTemplate'
import AlternanceTemplate    from '../templates/AlternanceTemplate'
import ParcoursupTemplate    from '../templates/ParcoursupTemplate'
import JobEtudiantTemplate   from '../templates/JobEtudiantTemplate'
import PremierEmploiTemplate from '../templates/PremierEmploiTemplate'
import LyceeProTemplate      from '../templates/LyceeProTemplate'
import BTSTemplate           from '../templates/BTSTemplate'
import STMGTemplate          from '../templates/STMGTemplate'

import { leaData, thomasData, sarahData, lucasData, camilleData, alexiaData, alternanceData } from '../data/sampleData'

/* ── Catalogue ────────────────────────────────────────────────────────────── */
const TEMPLATES = [
  { id: 'moderne',      name: 'Moderne',        description: 'Deux colonnes, barre latérale sombre',         category: 'generaliste', component: ModerneTemplate,       sampleData: sarahData },
  { id: 'minimaliste',  name: 'Minimaliste',     description: 'Une colonne, épuré et élégant',                category: 'generaliste', component: MinimalisteTemplate,   sampleData: thomasData },
  { id: 'alternance',   name: 'CV Alternance',   description: 'Sidebar vert, formation & projet pro',         category: 'alternance',  component: AlternanceTemplate,    sampleData: alternanceData, badge: 'Alternance',    badgeColor: '#1A6B47', badgeBg: '#EBF7F0' },
  { id: 'parcoursup',   name: 'CV Parcoursup',   description: 'Académique, bandeau bleu marine',             category: 'debutant',    component: ParcoursupTemplate,    sampleData: leaData,        badge: 'Lycéens',       badgeColor: '#185FA5', badgeBg: '#e8f0fb' },
  { id: 'etudiant',     name: 'Job Étudiant',    description: 'Disponibilité en avant, accents teal',        category: 'debutant',    component: JobEtudiantTemplate,   sampleData: thomasData,     badge: 'Étudiants',     badgeColor: '#1D9E75', badgeBg: '#ecfdf5' },
  { id: 'premieremploi',name: 'Premier Emploi',  description: 'Sidebar violet, projets académiques',         category: 'debutant',    component: PremierEmploiTemplate, sampleData: sarahData,      badge: 'Jeunes diplômés',badgeColor: '#534AB7', badgeBg: '#ede9fe' },
  { id: 'lyceepro',     name: 'Lycée Pro',       description: 'Clair, simple et rassurant',                  category: 'debutant',    component: LyceeProTemplate,      sampleData: lucasData,      badge: 'Lycée Pro',     badgeColor: '#2272AF', badgeBg: '#e8f3fb' },
  { id: 'bts',          name: 'CV BTS',          description: 'Structuré, sidebar navy, orienté compétences',category: 'debutant',    component: BTSTemplate,           sampleData: camilleData,    badge: 'BTS',           badgeColor: '#1A3B6E', badgeBg: '#e8eff8' },
  { id: 'stmg',         name: 'CV STMG',         description: 'Business, dégradé navy, deux colonnes',      category: 'debutant',    component: STMGTemplate,          sampleData: alexiaData,     badge: 'STMG',          badgeColor: '#1C4E80', badgeBg: '#e3edf7' },
]

const FILTERS = [
  { id: 'tous',        label: 'Tous',         count: 9 },
  { id: 'generaliste', label: 'Généralistes', count: 2 },
  { id: 'alternance',  label: 'Alternance',   count: 1 },
  { id: 'debutant',    label: 'Débutants',    count: 6 },
]

/* ── Composant ────────────────────────────────────────────────────────────── */
export default function TemplateSelector({ selected, onSelect }) {
  const [filter, setFilter] = useState('tous')
  const visible = filter === 'tous' ? TEMPLATES : TEMPLATES.filter(t => t.category === filter)

  return (
    <div>
      {/* Filtres pill-style */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {FILTERS.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold rounded-full border transition-all duration-200 ${
              filter === f.id
                ? 'bg-espresso text-parchment border-espresso shadow-sm'
                : 'bg-parchment text-driftwood border-warmtan hover:border-espresso hover:text-walnut'
            }`}
          >
            {f.label}
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
              filter === f.id ? 'bg-white/20 text-parchment' : 'bg-warmbeige text-driftwood'
            }`}>
              {f.count}
            </span>
          </button>
        ))}
      </div>

      {/* Grille 2 colonnes */}
      <div className="grid grid-cols-2 gap-3">
        {visible.map(t => (
          <TemplateCard
            key={t.id}
            template={t}
            isSelected={selected === t.id}
            onSelect={() => onSelect(t.id)}
          />
        ))}
      </div>

      {filter === 'debutant' && (
        <p className="mt-3 text-xs text-center text-driftwood font-medium">
          Optimisés pour les profils avec peu ou pas d'expérience.
        </p>
      )}
      {filter === 'alternance' && (
        <p className="mt-3 text-xs text-center text-driftwood font-medium">
          Conçu pour les étudiants en recherche d'alternance.
        </p>
      )}
    </div>
  )
}

/* ── Card ─────────────────────────────────────────────────────────────────── */
function TemplateCard({ template, isSelected, onSelect }) {
  const { name, description, badge, badgeColor, badgeBg, component: Tpl, sampleData } = template

  return (
    <button
      onClick={onSelect}
      className={`template-card ${isSelected ? 'template-selected' : ''} relative p-2.5 rounded-2xl border-2 text-left cursor-pointer ${
        isSelected
          ? 'border-rust bg-rust-light'
          : 'border-warmtan bg-parchment hover:border-rust/50'
      }`}
    >
      {/* Checkmark sélection */}
      {isSelected && (
        <div className="absolute top-2.5 right-2.5 w-5 h-5 bg-rust rounded-full flex items-center justify-center z-10 shadow-sm animate-pop">
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}

      {/* Badge */}
      {badge && (
        <div
          className="absolute top-2.5 left-2.5 z-10 text-[9px] font-bold px-2 py-0.5 rounded-full"
          style={{ color: badgeColor, background: badgeBg }}
        >
          {badge}
        </div>
      )}

      {/* Miniature live */}
      <TemplateThumbnail TemplateComponent={Tpl} data={sampleData} hasBadge={!!badge} />

      {/* Infos */}
      <div className="mt-2 px-0.5">
        <p className="font-extrabold text-walnut text-sm leading-tight">{name}</p>
        <p className="text-[11px] text-driftwood font-medium mt-0.5 leading-snug">{description}</p>
      </div>
    </button>
  )
}

/* ── Miniature live ───────────────────────────────────────────────────────── */
function TemplateThumbnail({ TemplateComponent, data, hasBadge }) {
  const outerRef = useRef(null)
  const [scale, setScale] = useState(0.22)

  useEffect(() => {
    const el = outerRef.current
    if (!el) return
    const update = () => {
      const w = el.getBoundingClientRect().width
      if (w > 0) setScale(w / 794)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div
      ref={outerRef}
      style={{
        width: '100%',
        aspectRatio: '794 / 950',
        overflow: 'hidden',
        position: 'relative',
        borderRadius: '8px',
        background: '#f8f5f0',
        marginTop: hasBadge ? '4px' : '0',
        border: '1px solid #E6DBC9',
      }}
    >
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '794px',
        transform: `scale(${scale})`, transformOrigin: 'top left',
        pointerEvents: 'none', userSelect: 'none',
      }}>
        <TemplateComponent cvData={data} />
      </div>
    </div>
  )
}
