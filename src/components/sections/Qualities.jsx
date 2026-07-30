import { useState } from 'react'
import SectionCard from './SectionCard'

export default function Qualities({ data, onChange }) {
  const [inputValue, setInputValue] = useState('')

  const addQuality = () => {
    const trimmed = inputValue.trim()
    if (trimmed && !data.includes(trimmed)) {
      onChange([...data, trimmed])
      setInputValue('')
    }
  }

  const removeQuality = q => onChange(data.filter(s => s !== q))

  const handleKeyDown = e => {
    if (e.key === 'Enter') { e.preventDefault(); addQuality() }
  }

  return (
    <SectionCard
      icon="✨"
      title="Qualités personnelles"
      subtitle="Soft skills affichés dans le modèle Alternance. Personnalise-les librement."
    >
      {data.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {data.map(q => (
            <span
              key={q}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-warmbeige text-walnut text-sm font-semibold rounded-full border border-warmtan"
            >
              {q}
              <button
                onClick={() => removeQuality(q)}
                className="w-4 h-4 flex items-center justify-center text-driftwood hover:text-rust rounded-full transition-colors"
                aria-label={`Supprimer ${q}`}
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        <input
          type="text"
          className="flex-1 px-3.5 py-2.5 bg-warmbeige border border-warmtan rounded-xl text-sm text-walnut placeholder-driftwood/50 focus:outline-none focus:ring-2 focus:border-transparent transition-all"
          style={{ '--tw-ring-color': '#F47B36' }}
          placeholder="Autonomie, Rigueur, Esprit d'équipe…"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={addQuality}
          disabled={!inputValue.trim()}
          className="px-4 py-2.5 btn-primary rounded-xl disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {data.length === 0 && (
        <p className="mt-3 text-xs text-driftwood/60 text-center">
          Aucune qualité ajoutée — les défauts par défaut seront utilisés
        </p>
      )}
    </SectionCard>
  )
}
