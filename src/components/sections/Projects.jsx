import SectionCard from './SectionCard'
import { createId } from '../../utils/helpers'

const input = 'w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-200'
const label = 'block text-sm font-medium text-gray-700 mb-1.5'

const emptyEntry = () => ({
  id: createId(),
  name: '',
  role: '',
  location: '',
  description: '',
  link: '',
})

export default function Projects({ data, onChange }) {
  const addEntry = () => onChange([...data, emptyEntry()])
  const removeEntry = id => onChange(data.filter(e => e.id !== id))
  const updateEntry = (id, field, value) =>
    onChange(data.map(e => (e.id === id ? { ...e, [field]: value } : e)))

  return (
    <SectionCard
      icon="🚀"
      title="Projets"
      subtitle="Mettez en avant vos réalisations personnelles ou professionnelles"
    >
      <div className="space-y-5">
        {data.map((entry, index) => (
          <div
            key={entry.id}
            className="animate-enter p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                Projet {index + 1}
              </span>
              {data.length > 1 && (
                <button
                  onClick={() => removeEntry(entry.id)}
                  className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Supprimer
                </button>
              )}
            </div>

            <div>
              <label className={label}>Nom du projet</label>
              <input
                type="text"
                className={input}
                placeholder="Portfolio en ligne, Application météo, API REST…"
                value={entry.name}
                onChange={e => updateEntry(entry.id, 'name', e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={label}>
                  Ton rôle <span className="text-gray-400 font-normal text-xs">(optionnel)</span>
                </label>
                <input
                  type="text"
                  className={input}
                  placeholder="Fondateur · Responsable marketing · Développeur"
                  value={entry.role || ''}
                  onChange={e => updateEntry(entry.id, 'role', e.target.value)}
                />
              </div>
              <div>
                <label className={label}>
                  Lieu <span className="text-gray-400 font-normal text-xs">(optionnel)</span>
                </label>
                <input
                  type="text"
                  className={input}
                  placeholder="Nantes · À distance"
                  value={entry.location || ''}
                  onChange={e => updateEntry(entry.id, 'location', e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className={label}>
                Description{' '}
                <span className="text-gray-400 font-normal text-xs">— une ligne = un point</span>
              </label>
              <textarea
                rows={3}
                className={`${input} resize-none`}
                placeholder={`Application web de gestion de finances personnelles\nVisualisation des dépenses en temps réel\nDéveloppée en React, déployée sur Vercel`}
                value={entry.description}
                onChange={e => updateEntry(entry.id, 'description', e.target.value)}
              />
            </div>

            <div>
              <label className={label}>
                Lien{' '}
                <span className="text-gray-400 font-normal">(optionnel)</span>
              </label>
              <input
                type="url"
                className={input}
                placeholder="https://github.com/user/projet ou https://monprojet.fr"
                value={entry.link}
                onChange={e => updateEntry(entry.id, 'link', e.target.value)}
              />
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={addEntry}
        className="mt-4 flex items-center gap-2 w-full px-4 py-3 text-sm font-medium text-blue-700 bg-blue-50 border-2 border-dashed border-blue-200 rounded-xl hover:bg-blue-100 hover:border-blue-400 transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Ajouter un projet
      </button>
    </SectionCard>
  )
}
