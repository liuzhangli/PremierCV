import { useState } from 'react'
import SectionCard from './SectionCard'

export default function Skills({ data, onChange }) {
  const [inputValue, setInputValue] = useState('')

  const addSkill = () => {
    const trimmed = inputValue.trim()
    if (trimmed && !data.includes(trimmed)) {
      onChange([...data, trimmed])
      setInputValue('')
    }
  }

  const removeSkill = skill => onChange(data.filter(s => s !== skill))

  const handleKeyDown = e => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addSkill()
    }
  }

  return (
    <SectionCard
      title="Compétences"
      subtitle="Appuyez sur Entrée ou cliquez sur + pour ajouter une compétence"
    >
      {/* Tag display */}
      {data.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {data.map(skill => (
            <span
              key={skill}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-rust-light text-rust-dark text-sm font-medium rounded-full"
            >
              {skill}
              <button
                onClick={() => removeSkill(skill)}
                className="w-4 h-4 flex items-center justify-center text-rust hover:text-rust hover:bg-warmbeige rounded-full transition-colors"
                aria-label={`Supprimer ${skill}`}
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Input row */}
      <div className="flex gap-2">
        <input
          type="text"
          className="flex-1 px-3.5 py-2.5 bg-parchment border border-warmtan rounded-xl text-sm text-walnut placeholder-driftwood focus:outline-none focus:ring-2 focus:ring-rust focus:border-transparent focus:bg-white transition-all duration-200"
          placeholder="React, TypeScript, Gestion de projet…"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={addSkill}
          disabled={!inputValue.trim()}
          className="px-4 py-2.5 bg-rust hover:bg-rust-dark disabled:bg-warmtan text-white text-sm font-semibold rounded-xl transition-all duration-200 active:scale-95"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {data.length === 0 && (
        <p className="mt-3 text-xs text-driftwood text-center">
          Aucune compétence ajoutée pour l'instant
        </p>
      )}
    </SectionCard>
  )
}
