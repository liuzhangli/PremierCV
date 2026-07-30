/* ─── Extrascolaire / Associatif ──────────────────────────────────────────────
   Bénévolat, club sportif, BDE, délégué de classe, engagement associatif…
   Structure : rôle · organisation · lieu · dates · description.
─────────────────────────────────────────────────────────────────────────── */
import SectionCard from './SectionCard'
import { createId } from '../../utils/helpers'

const input = 'w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-200'
const label = 'block text-sm font-medium text-gray-700 mb-1.5'

const emptyEntry = () => ({
  id: createId(),
  role: '',
  organization: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
  description: '',
})

export default function Extracurricular({ data = [], onChange }) {
  const addEntry    = () => onChange([...data, emptyEntry()])
  const removeEntry = id => onChange(data.filter(e => e.id !== id))
  const updateEntry = (id, field, value) =>
    onChange(data.map(e => (e.id === id ? { ...e, [field]: value } : e)))

  return (
    <SectionCard
      icon="🤝"
      title="Extrascolaire & associatif"
      subtitle="Bénévolat, club, association, délégué, engagement citoyen"
    >
      <div className="space-y-5">
        {data.map((entry, index) => (
          <div
            key={entry.id}
            className="animate-enter relative p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                Activité {index + 1}
              </span>
              <button
                onClick={() => removeEntry(entry.id)}
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Supprimer
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={label}>Rôle</label>
                <input
                  type="text"
                  className={input}
                  placeholder="Bénévole · Trésorier · Capitaine"
                  value={entry.role}
                  onChange={e => updateEntry(entry.id, 'role', e.target.value)}
                />
              </div>
              <div>
                <label className={label}>Association / structure</label>
                <input
                  type="text"
                  className={input}
                  placeholder="Restos du Cœur · BDE · Club de basket"
                  value={entry.organization}
                  onChange={e => updateEntry(entry.id, 'organization', e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={label}>
                  Lieu <span className="text-gray-400 font-normal text-xs">(optionnel)</span>
                </label>
                <input
                  type="text"
                  className={input}
                  placeholder="Rennes (35)"
                  value={entry.location}
                  onChange={e => updateEntry(entry.id, 'location', e.target.value)}
                />
              </div>
              <div>
                <label className={label}>Date de début</label>
                <input
                  type="text"
                  className={input}
                  placeholder="Sep 2023"
                  value={entry.startDate}
                  onChange={e => updateEntry(entry.id, 'startDate', e.target.value)}
                />
              </div>
              <div>
                <label className={label}>Date de fin</label>
                <input
                  type="text"
                  className={`${input} ${entry.current ? 'opacity-50 cursor-not-allowed' : ''}`}
                  placeholder="Juin 2024"
                  value={entry.current ? '' : entry.endDate}
                  disabled={entry.current}
                  onChange={e => updateEntry(entry.id, 'endDate', e.target.value)}
                />
                <label className="flex items-center gap-2 mt-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded text-blue-700 border-gray-300 focus:ring-blue-500"
                    checked={entry.current}
                    onChange={e => updateEntry(entry.id, 'current', e.target.checked)}
                  />
                  <span className="text-xs text-gray-600">Toujours en cours</span>
                </label>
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
                placeholder={`Organisation de collectes alimentaires hebdomadaires\nEncadrement d'une équipe de 8 bénévoles\nGestion des stocks et des plannings`}
                value={entry.description}
                onChange={e => updateEntry(entry.id, 'description', e.target.value)}
              />
            </div>
          </div>
        ))}

        {data.length === 0 && (
          <p className="text-sm text-gray-500 leading-relaxed">
            Le bénévolat, un club sportif ou un rôle de délégué comptent autant qu'un stage
            quand on débute. Ajoute-les ici.
          </p>
        )}
      </div>

      <button
        onClick={addEntry}
        className="mt-4 flex items-center gap-2 w-full px-4 py-3 text-sm font-medium text-amber-700 bg-amber-50 border-2 border-dashed border-amber-200 rounded-xl hover:bg-amber-100 hover:border-amber-400 transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Ajouter une activité
      </button>
    </SectionCard>
  )
}
