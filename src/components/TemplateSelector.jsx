/* ─── TemplateSelector ───────────────────────────────────────────────────────
   Affiche les 9 templates en miniatures réelles (scale dynamique via
   ResizeObserver), avec onglets de filtre et badges par cible.
   Cartes plus grandes (aspect ratio 794/950) pour une meilleure lisibilité.
─────────────────────────────────────────────────────────────────────────── */
import { useState, useRef, useEffect } from 'react'

// Templates généralistes
import ModerneTemplate       from '../templates/ModerneTemplate'
import MinimalisteTemplate   from '../templates/MinimalisteTemplate'

// Template alternance
import AlternanceTemplate    from '../templates/AlternanceTemplate'

// Templates débutants (existants)
import ParcoursupTemplate    from '../templates/ParcoursupTemplate'
import JobEtudiantTemplate   from '../templates/JobEtudiantTemplate'
import PremierEmploiTemplate from '../templates/PremierEmploiTemplate'

// Templates débutants (nouveaux)
import LyceeProTemplate      from '../templates/LyceeProTemplate'
import BTSTemplate           from '../templates/BTSTemplate'
import STMGTemplate          from '../templates/STMGTemplate'

// Données fictives pour les miniatures
import { leaData, thomasData, sarahData, lucasData, camilleData, alexiaData, alternanceData } from '../data/sampleData'

/* ── Catalogue des 9 templates ────────────────────────────────────────────── */
const TEMPLATES = [
  // ── Généralistes ──────────────────────────────────────
  {
    id: 'moderne',
    name: 'Moderne',
    description: 'Deux colonnes, barre latérale sombre',
    category: 'generaliste',
    component: ModerneTemplate,
    sampleData: sarahData,
  },
  {
    id: 'minimaliste',
    name: 'Minimaliste',
    description: 'Une colonne, épuré et élégant',
    category: 'generaliste',
    component: MinimalisteTemplate,
    sampleData: thomasData,
  },
  // ── Alternance ────────────────────────────────────────
  {
    id: 'alternance',
    name: 'CV Alternance',
    description: 'Sidebar vert, formation & projet pro en avant',
    category: 'alternance',
    badge: 'Alternance',
    badgeColor: '#1A6B47',
    badgeBg: '#EBF7F0',
    component: AlternanceTemplate,
    sampleData: alternanceData,
  },
  // ── Débutants ─────────────────────────────────────────
  {
    id: 'parcoursup',
    name: 'CV Parcoursup',
    description: 'Académique, bandeau bleu marine',
    category: 'debutant',
    badge: 'Lycéens',
    badgeColor: '#185FA5',
    badgeBg: '#e8f0fb',
    component: ParcoursupTemplate,
    sampleData: leaData,
  },
  {
    id: 'etudiant',
    name: 'CV Job Étudiant',
    description: 'Disponibilité en avant, accents teal',
    category: 'debutant',
    badge: 'Étudiants',
    badgeColor: '#1D9E75',
    badgeBg: '#ecfdf5',
    component: JobEtudiantTemplate,
    sampleData: thomasData,
  },
  {
    id: 'premieremploi',
    name: 'CV Premier Emploi',
    description: 'Sidebar violet, projets académiques',
    category: 'debutant',
    badge: 'Jeunes diplômés',
    badgeColor: '#534AB7',
    badgeBg: '#ede9fe',
    component: PremierEmploiTemplate,
    sampleData: sarahData,
  },
  {
    id: 'lyceepro',
    name: 'CV Lycée Pro',
    description: 'Clair, simple et rassurant',
    category: 'debutant',
    badge: 'Lycée Pro',
    badgeColor: '#2272AF',
    badgeBg: '#e8f3fb',
    component: LyceeProTemplate,
    sampleData: lucasData,
  },
  {
    id: 'bts',
    name: 'CV BTS',
    description: 'Structuré, sidebar navy, orienté compétences',
    category: 'debutant',
    badge: 'BTS',
    badgeColor: '#1A3B6E',
    badgeBg: '#e8eff8',
    component: BTSTemplate,
    sampleData: camilleData,
  },
  {
    id: 'stmg',
    name: 'CV STMG',
    description: 'Business, dégradé navy, deux colonnes',
    category: 'debutant',
    badge: 'STMG',
    badgeColor: '#1C4E80',
    badgeBg: '#e3edf7',
    component: STMGTemplate,
    sampleData: alexiaData,
  },
]

/* ── Onglets de filtre ─────────────────────────────────────────────────────── */
const FILTERS = [
  { id: 'tous',        label: 'Tous',         count: 9 },
  { id: 'generaliste', label: 'Généralistes', count: 2 },
  { id: 'alternance',  label: 'Alternance',   count: 1 },
  { id: 'debutant',    label: 'Débutants',    count: 6 },
]

/* ── Composant principal ────────────────────────────────────────────────────── */
export default function TemplateSelector({ selected, onSelect }) {
  const [filter, setFilter] = useState('tous')

  const visible = filter === 'tous'
    ? TEMPLATES
    : TEMPLATES.filter(t => t.category === filter)

  return (
    <div>
      {/* ── Barre de filtres ─────────────────────────────────── */}
      <div className="flex gap-1 mb-5 p-1 bg-gray-100 rounded-xl">
        {FILTERS.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
              filter === f.id
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {f.label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${
              filter === f.id ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-400'
            }`}>
              {f.count}
            </span>
          </button>
        ))}
      </div>

      {/* ── Grille des cards (2 colonnes pour des cartes plus grandes) ── */}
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

      {/* Hint débutants */}
      {filter === 'debutant' && (
        <p className="mt-3 text-xs text-center text-gray-400">
          Ces modèles sont optimisés pour les profils avec peu ou pas d'expérience.
        </p>
      )}
      {/* Hint alternance */}
      {filter === 'alternance' && (
        <p className="mt-3 text-xs text-center text-gray-400">
          Modèle conçu pour les étudiants en recherche d'alternance (apprentissage ou professionnalisation).
        </p>
      )}
    </div>
  )
}

/* ── Card individuelle ──────────────────────────────────────────────────────── */
function TemplateCard({ template, isSelected, onSelect }) {
  const { name, description, badge, badgeColor, badgeBg, component: Tpl, sampleData } = template

  return (
    <button
      onClick={onSelect}
      className={`relative p-2.5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer group ${
        isSelected
          ? 'border-blue-600 bg-blue-50 shadow-lg shadow-blue-100'
          : 'border-gray-200 bg-white hover:border-blue-200 hover:shadow-md'
      }`}
    >
      {/* Checkmark sélection */}
      {isSelected && (
        <div className="absolute top-2.5 right-2.5 w-5 h-5 bg-blue-700 rounded-full flex items-center justify-center z-10">
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}

      {/* Badge catégorie débutant */}
      {badge && (
        <div
          className="absolute top-2.5 left-2.5 z-10 text-xs font-bold px-2 py-0.5 rounded-full"
          style={{ color: badgeColor, background: badgeBg, fontSize: '9px', letterSpacing: '0.3px' }}
        >
          {badge}
        </div>
      )}

      {/* ── Miniature live ── */}
      <TemplateThumbnail TemplateComponent={Tpl} data={sampleData} hasBadge={!!badge} />

      {/* Infos */}
      <div className="mt-2 px-0.5">
        <p className="font-semibold text-gray-900 text-sm leading-tight">{name}</p>
        <p className="text-xs text-gray-400 mt-0.5 leading-snug">{description}</p>
      </div>
    </button>
  )
}

/* ── Miniature : rendu réel du template à l'échelle ───────────────────────── */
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

  // Aspect ratio 794/950 — montre environ 85% du CV (beaucoup plus lisible)
  return (
    <div
      ref={outerRef}
      style={{
        width: '100%',
        aspectRatio: '794 / 950',
        overflow: 'hidden',
        position: 'relative',
        borderRadius: '6px',
        background: '#f9fafb',
        marginTop: hasBadge ? '4px' : '0',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '794px',
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        <TemplateComponent cvData={data} />
      </div>
    </div>
  )
}
