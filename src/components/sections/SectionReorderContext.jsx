/* ─── SectionReorderContext ───────────────────────────────────────────────────
   Permet à CVForm de fournir les contrôles ↑/↓ à chaque SectionCard sans
   modifier la signature des 8 composants de section intermédiaires.
   Valeur : { onMoveUp, onMoveDown, canMoveUp, canMoveDown, label } ou null.
─────────────────────────────────────────────────────────────────────────── */
import { createContext, useContext } from 'react'

const SectionReorderContext = createContext(null)

export function SectionReorderProvider({ value, children }) {
  return (
    <SectionReorderContext.Provider value={value}>
      {children}
    </SectionReorderContext.Provider>
  )
}

export function useSectionReorder() {
  return useContext(SectionReorderContext)
}
