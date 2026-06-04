/* ─── CVProgressBar ────────────────────────────────────────────────────────────
   Indicateur de complétion du CV.
   Score calculé sur les champs clés ; se met à jour en temps réel.
─────────────────────────────────────────────────────────────────────────── */

/* ── Calcul du score sur 100 ─────────────────────────────────────────────── */
function computeScore(cvData) {
  let score = 0
  const { personal, summary, experience, education, skills, languages } = cvData

  // Identité (10 pts)
  if (personal.firstName?.trim() && personal.lastName?.trim()) score += 10
  // Titre / poste (8 pts)
  if (personal.title?.trim()) score += 8
  // Email (7 pts)
  if (personal.email?.trim()) score += 7
  // Téléphone (7 pts)
  if (personal.phone?.trim()) score += 7
  // Ville (5 pts)
  if (personal.city?.trim()) score += 5
  // LinkedIn (3 pts — bonus)
  if (personal.linkedin?.trim()) score += 3

  // Résumé / accroche (10 pts — au moins 40 caractères)
  if (summary?.trim().length >= 40) score += 10

  // Expérience (20 pts — au moins 1 entrée avec poste + entreprise)
  const hasExp = experience?.some(e => e.position?.trim() && e.company?.trim())
  if (hasExp) score += 20

  // Formation (15 pts — au moins 1 entrée avec diplôme + école)
  const hasEdu = education?.some(e => e.degree?.trim() && e.school?.trim())
  if (hasEdu) score += 15

  // Compétences (10 pts — au moins 3)
  if (skills?.length >= 3) score += 10
  else if (skills?.length >= 1) score += 4

  // Langue (5 pts — au moins 1 renseignée)
  const hasLang = languages?.some(l => l.language?.trim())
  if (hasLang) score += 5

  return Math.min(score, 100)
}

/* ── Niveau affiché selon le score ───────────────────────────────────────── */
function getLevel(score) {
  if (score >= 90) return { label: 'CV complet',                color: '#16a34a', bg: '#dcfce7', bar: '#22c55e' }
  if (score >= 70) return { label: 'Presque terminé',           color: '#0284c7', bg: '#e0f2fe', bar: '#38bdf8' }
  if (score >= 45) return { label: 'En bonne voie',             color: '#d97706', bg: '#fef3c7', bar: '#fbbf24' }
  if (score >= 20) return { label: 'Continuez à remplir',       color: '#ea580c', bg: '#ffedd5', bar: '#fb923c' }
  return                  { label: 'Commencez votre profil',    color: '#6b7280', bg: '#f3f4f6', bar: '#d1d5db' }
}

/* ── Composant ───────────────────────────────────────────────────────────── */
export default function CVProgressBar({ cvData }) {
  const score = computeScore(cvData)
  const level = getLevel(score)

  return (
    <div className="flex-shrink-0 bg-white border-b border-gray-100 px-4 sm:px-6 py-2.5">
      <div className="max-w-2xl mx-auto xl:max-w-none flex items-center gap-3">

        {/* Label état */}
        <span
          className="flex-shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full whitespace-nowrap"
          style={{ color: level.color, background: level.bg }}
        >
          {level.label}
        </span>

        {/* Barre de progression */}
        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${score}%`, background: level.bar }}
          />
        </div>

        {/* Pourcentage */}
        <span className="flex-shrink-0 text-xs font-semibold text-gray-500 w-9 text-right tabular-nums">
          {score}%
        </span>
      </div>
    </div>
  )
}
