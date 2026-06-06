/* ─── CVProgressBar ────────────────────────────────────────────────────────────
   Indicateur gamifié de complétion du CV.
   Barre orange qui grossit à chaque champ rempli + message d'encouragement.
─────────────────────────────────────────────────────────────────────────── */

function computeScore(cvData) {
  let score = 0
  const { personal, summary, experience, education, skills, languages } = cvData

  if (personal.firstName?.trim() && personal.lastName?.trim()) score += 10
  if (personal.title?.trim())   score += 8
  if (personal.email?.trim())   score += 7
  if (personal.phone?.trim())   score += 7
  if (personal.city?.trim())    score += 5
  if (personal.linkedin?.trim()) score += 3
  if (summary?.trim().length >= 40) score += 10

  const hasExp = experience?.some(e => e.position?.trim() && e.company?.trim())
  if (hasExp) score += 20

  const hasEdu = education?.some(e => e.degree?.trim() && e.school?.trim())
  if (hasEdu) score += 15

  if (skills?.length >= 3)      score += 10
  else if (skills?.length >= 1) score += 4

  const hasLang = languages?.some(l => l.language?.trim())
  if (hasLang) score += 5

  return Math.min(score, 100)
}

/* ── Niveaux ─────────────────────────────────────────────────────────────── */
function getLevel(score) {
  if (score >= 90) return { emoji: '🏆', label: 'CV prêt !',        hint: null,                           complete: true  }
  if (score >= 70) return { emoji: '⚡', label: 'Presque !',        hint: 'Plus que quelques champs 💪',   complete: false }
  if (score >= 45) return { emoji: '🔥', label: 'En route',         hint: 'Continue, tu y es presque !',  complete: false }
  if (score >= 20) return { emoji: '💪', label: 'Bien parti !',     hint: 'Ajoute tes expériences',        complete: false }
  return                  { emoji: '🌱', label: 'Allez, on lance !', hint: 'Commence par ton nom et ton titre', complete: false }
}

/* ── Composant ───────────────────────────────────────────────────────────── */
export default function CVProgressBar({ cvData }) {
  const score = computeScore(cvData)
  const level = getLevel(score)

  return (
    <div className="flex-shrink-0 bg-parchment border-b border-warmtan px-4 sm:px-6 py-2.5">
      <div className="max-w-2xl mx-auto xl:max-w-none flex items-center gap-3">

        {/* Emoji + label */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <span className="text-base leading-none">{level.emoji}</span>
          <span className="text-xs font-extrabold text-rust whitespace-nowrap">
            {level.label}
          </span>
        </div>

        {/* Barre orange */}
        <div className="flex-1 h-3 bg-warmbeige rounded-full overflow-hidden border border-warmtan">
          <div
            className={`h-full rounded-full transition-all duration-500 ease-out ${level.complete ? 'bar-complete' : ''}`}
            style={{
              width: `${score}%`,
              background: score >= 90
                ? 'linear-gradient(90deg, #F47B36, #E8B44A)'
                : 'linear-gradient(90deg, #F47B36, #f5924a)',
            }}
          />
        </div>

        {/* Pourcentage */}
        <span className="flex-shrink-0 text-xs font-extrabold text-rust tabular-nums" style={{ minWidth: '2.5rem', textAlign: 'right' }}>
          {score}%
        </span>

      </div>

      {/* Message d'encouragement */}
      {level.hint && (
        <p className="max-w-2xl mx-auto xl:max-w-none text-xs text-driftwood font-semibold mt-1 pl-px">
          {level.hint}
        </p>
      )}
      {level.complete && (
        <p className="max-w-2xl mx-auto xl:max-w-none text-xs font-extrabold text-rust mt-1 pl-px animate-fade-up">
          🎉 Ton CV est complet — télécharge le PDF !
        </p>
      )}
    </div>
  )
}
