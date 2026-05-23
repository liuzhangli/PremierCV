import SectionCard from './SectionCard'
import { createId } from '../../utils/helpers'

const input = 'w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all duration-200'
const label = 'block text-sm font-medium text-gray-700 mb-1.5'

const emptyEntry = () => ({
  id: createId(),
  name: '',
  organization: '',
  date: '',
})

export default function Certifications({ data, onChange }) {
  const addEntry = () => onChange([...data, emptyEntry()])
  const removeEntry = id => onChange(data.filter(e => e.id !== id))
  const updateEntry = (id, field, value) =>
    onChange(data.map(e => (e.id === id ? { ...e, [field]: value } : e)))

  return (
    <SectionCard
      icon="🏆"
      title="Certifications"
      subtitle="Diplômes professionnels, certifications et accréditations"
    >
      <div className="space-y-5">
        {data.map((entry, index) => (
          <div
            key={entry.id}
            className="animate-enter p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">
                Certification {index + 1}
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className={label}>Nom de la certification</label>
                <input
                  type="text"
                  className={input}
                  placeholder="AWS Certified Solutions Architect · PSM I · TOEIC…"
                  value={entry.name}
                  onChange={e => updateEntry(entry.id, 'name', e.target.value)}
                />
              </div>
              <div>
                <label className={label}>Organisme délivrant</label>
                <input
                  type="text"
                  className={input}
                  placeholder="Amazon Web Services, Scrum.org…"
                  value={entry.organization}
                  onChange={e => updateEntry(entry.id, 'organization', e.target.value)}
                />
              </div>
              <div>
                <label className={label}>Date d'obtention</label>
                <input
                  type="text"
                  className={input}
                  placeholder="Mars 2024"
                  value={entry.date}
                  onChange={e => updateEntry(entry.id, 'date', e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={addEntry}
        className="mt-4 flex items-center gap-2 w-full px-4 py-3 text-sm font-medium text-amber-600 bg-amber-50 border-2 border-dashed border-amber-200 rounded-xl hover:bg-amber-100 hover:border-amber-400 transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Ajouter une certification
      </button>
    </SectionCard>
  )
}
