import SectionCard from './SectionCard'
import { createId } from '../../utils/helpers'

const input = 'w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all duration-200'
const label = 'block text-sm font-medium text-gray-700 mb-1.5'

const LEVELS = ['Natif', 'Bilingue', 'Courant', 'Avancé', 'Intermédiaire', 'Débutant']

const emptyEntry = () => ({
  id: createId(),
  language: '',
  level: 'Courant',
})

export default function Languages({ data, onChange }) {
  const addEntry = () => onChange([...data, emptyEntry()])
  const removeEntry = id => onChange(data.filter(e => e.id !== id))
  const updateEntry = (id, field, value) =>
    onChange(data.map(e => (e.id === id ? { ...e, [field]: value } : e)))

  return (
    <SectionCard
      icon="🌍"
      title="Langues"
      subtitle="Vos compétences linguistiques et leur niveau de maîtrise"
    >
      <div className="space-y-3">
        {data.map((entry, index) => (
          <div
            key={entry.id}
            className="animate-enter flex items-end gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200"
          >
            <div className="flex-1">
              <label className={label}>Langue</label>
              <input
                type="text"
                className={input}
                placeholder="Français, Anglais, Espagnol…"
                value={entry.language}
                onChange={e => updateEntry(entry.id, 'language', e.target.value)}
              />
            </div>

            <div className="w-44 shrink-0">
              <label className={label}>Niveau</label>
              <select
                className={input}
                value={entry.level}
                onChange={e => updateEntry(entry.id, 'level', e.target.value)}
              >
                {LEVELS.map(l => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>

            {data.length > 1 && (
              <button
                onClick={() => removeEntry(entry.id)}
                className="mb-0.5 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 shrink-0"
                aria-label="Supprimer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={addEntry}
        className="mt-4 flex items-center gap-2 w-full px-4 py-3 text-sm font-medium text-cyan-600 bg-cyan-50 border-2 border-dashed border-cyan-200 rounded-xl hover:bg-cyan-100 hover:border-cyan-400 transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Ajouter une langue
      </button>
    </SectionCard>
  )
}
