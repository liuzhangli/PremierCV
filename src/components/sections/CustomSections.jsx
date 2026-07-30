/* ─── Rubriques personnalisées ────────────────────────────────────────────────
   L'utilisateur crée sa propre rubrique (nom libre) et y ajoute des entrées
   disposant de tous les champs possibles : titre, sous-titre, lieu, dates,
   description et lien. Chaque champ vide est simplement ignoré à l'affichage,
   ce qui permet aussi bien une liste de récompenses qu'un parcours sportif.
─────────────────────────────────────────────────────────────────────────── */
import SectionCard from './SectionCard'
import { createId } from '../../utils/helpers'

const input = 'w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-200'
const label = 'block text-sm font-medium text-gray-700 mb-1.5'

const emptyItem = () => ({
  id: createId(),
  title: '',
  subtitle: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
  description: '',
  link: '',
})

const emptySection = () => ({
  id: createId(),
  title: '',
  items: [emptyItem()],
})

export default function CustomSections({ data = [], onChange }) {
  const addSection    = () => onChange([...data, emptySection()])
  const removeSection = id => onChange(data.filter(s => s.id !== id))

  const updateSectionTitle = (id, value) =>
    onChange(data.map(s => (s.id === id ? { ...s, title: value } : s)))

  const updateItems = (sectionId, items) =>
    onChange(data.map(s => (s.id === sectionId ? { ...s, items } : s)))

  return (
    <SectionCard
      icon="✨"
      title="Ma rubrique personnalisée"
      subtitle="Crée la rubrique qui manque à ton CV : récompenses, permis, publications…"
    >
      <div className="space-y-6">
        {data.map((section, sIdx) => (
          <div
            key={section.id}
            className="animate-enter p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-4"
          >
            <div className="flex items-end gap-3">
              <div className="flex-1 min-w-0">
                <label className={label}>Nom de la rubrique {sIdx + 1}</label>
                <input
                  type="text"
                  className={input}
                  placeholder="Distinctions · Permis & mobilité · Publications"
                  value={section.title}
                  onChange={e => updateSectionTitle(section.id, e.target.value)}
                />
              </div>
              <button
                onClick={() => removeSection(section.id)}
                title="Supprimer la rubrique"
                className="flex-shrink-0 flex items-center gap-1 px-2.5 py-2.5 text-xs font-medium text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>

            <CustomItems
              items={section.items || []}
              onChange={items => updateItems(section.id, items)}
            />
          </div>
        ))}

        {data.length === 0 && (
          <p className="text-sm text-gray-500 leading-relaxed">
            Aucune rubrique personnalisée pour l'instant. Utile si ton profil a quelque chose
            que les rubriques classiques ne couvrent pas.
          </p>
        )}
      </div>

      <button
        onClick={addSection}
        className="mt-4 flex items-center gap-2 w-full px-4 py-3 text-sm font-medium text-purple-700 bg-purple-50 border-2 border-dashed border-purple-200 rounded-xl hover:bg-purple-100 hover:border-purple-400 transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Créer une rubrique
      </button>
    </SectionCard>
  )
}

/* ── Entrées d'une rubrique ──────────────────────────────────────────────── */
function CustomItems({ items, onChange }) {
  const addItem    = () => onChange([...items, emptyItem()])
  const removeItem = id => onChange(items.filter(i => i.id !== id))
  const updateItem = (id, field, value) =>
    onChange(items.map(i => (i.id === id ? { ...i, [field]: value } : i)))

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={item.id} className="p-3.5 bg-white rounded-xl border border-gray-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full">
              Entrée {index + 1}
            </span>
            {items.length > 1 && (
              <button
                onClick={() => removeItem(item.id)}
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Supprimer
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={label}>Titre</label>
              <input
                type="text"
                className={input}
                placeholder="Champion régional de judo"
                value={item.title}
                onChange={e => updateItem(item.id, 'title', e.target.value)}
              />
            </div>
            <div>
              <label className={label}>
                Sous-titre <span className="text-gray-400 font-normal text-xs">(optionnel)</span>
              </label>
              <input
                type="text"
                className={input}
                placeholder="Fédération Française de Judo"
                value={item.subtitle}
                onChange={e => updateItem(item.id, 'subtitle', e.target.value)}
              />
            </div>
            <div>
              <label className={label}>
                Lieu <span className="text-gray-400 font-normal text-xs">(optionnel)</span>
              </label>
              <input
                type="text"
                className={input}
                placeholder="Bordeaux"
                value={item.location}
                onChange={e => updateItem(item.id, 'location', e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={label}>Début</label>
                <input
                  type="text"
                  className={input}
                  placeholder="2023"
                  value={item.startDate}
                  onChange={e => updateItem(item.id, 'startDate', e.target.value)}
                />
              </div>
              <div>
                <label className={label}>Fin</label>
                <input
                  type="text"
                  className={`${input} ${item.current ? 'opacity-50 cursor-not-allowed' : ''}`}
                  placeholder="2024"
                  value={item.current ? '' : item.endDate}
                  disabled={item.current}
                  onChange={e => updateItem(item.id, 'endDate', e.target.value)}
                />
              </div>
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              className="w-4 h-4 rounded text-blue-700 border-gray-300 focus:ring-blue-500"
              checked={item.current}
              onChange={e => updateItem(item.id, 'current', e.target.checked)}
            />
            <span className="text-xs text-gray-600">Toujours en cours</span>
          </label>

          <div>
            <label className={label}>
              Description{' '}
              <span className="text-gray-400 font-normal text-xs">— une ligne = un point</span>
            </label>
            <textarea
              rows={3}
              className={`${input} resize-none`}
              placeholder={`Ce que tu as fait, appris ou obtenu`}
              value={item.description}
              onChange={e => updateItem(item.id, 'description', e.target.value)}
            />
          </div>

          <div>
            <label className={label}>
              Lien <span className="text-gray-400 font-normal text-xs">(optionnel)</span>
            </label>
            <input
              type="url"
              className={input}
              placeholder="https://…"
              value={item.link}
              onChange={e => updateItem(item.id, 'link', e.target.value)}
            />
          </div>
        </div>
      ))}

      <button
        onClick={addItem}
        className="flex items-center gap-2 w-full px-4 py-2.5 text-sm font-medium text-purple-700 bg-purple-50 border-2 border-dashed border-purple-200 rounded-xl hover:bg-purple-100 hover:border-purple-400 transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Ajouter une entrée
      </button>
    </div>
  )
}
