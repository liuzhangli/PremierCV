/* ─── Avertissement « le CV dépasse une page » ────────────────────────────────
   Un CV tient sur une page A4, point. Plutôt que de produire un PDF de deux
   pages, on prévient l'utilisateur et on lui propose l'action qui règle le
   problème en un clic : réduire la taille du texte.

   Deux cas :
     · une taille plus petite suffirait  → bouton « Réduire à X % »
     · même 75 % ne suffit pas           → il faut retirer du contenu
─────────────────────────────────────────────────────────────────────────── */
import { FONT_SCALE_MIN, suggestFontScale } from '../utils/a4'

export default function A4OverflowWarning({
  overflowPercent,
  heightPx,
  fontScale,
  onFontScaleChange,
  compact = false,
}) {
  const suggested = suggestFontScale(fontScale, heightPx)
  const canShrink = suggested !== null && typeof onFontScaleChange === 'function'
  const atMinimum = fontScale <= FONT_SCALE_MIN + 0.001

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-2xl border ${compact ? 'px-3 py-2.5' : 'px-4 py-3'}`}
      style={{ background: '#FDE8E2', borderColor: '#E8431E' }}
    >
      <svg
        className={`${compact ? 'w-4 h-4' : 'w-5 h-5'} flex-shrink-0 mt-0.5`}
        style={{ color: '#C73518' }}
        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      </svg>

      <div className="min-w-0 flex-1">
        <p className={`font-extrabold text-walnut ${compact ? 'text-xs' : 'text-sm'} leading-snug`}>
          Ton CV dépasse une page A4 d'environ {overflowPercent} %
        </p>
        <p className={`text-espresso ${compact ? 'text-[11px]' : 'text-xs'} mt-1 leading-snug`}>
          {atMinimum || !suggested
            ? 'La taille du texte est déjà au minimum : retire quelques lignes de description ou une rubrique pour que tout tienne sur une page.'
            : 'Réduis la taille du texte, ou retire quelques lignes de description. Le PDF fait toujours exactement une page A4.'}
        </p>

        {canShrink && (
          <button
            type="button"
            onClick={() => onFontScaleChange(suggested)}
            className={`mt-2 inline-flex items-center gap-1.5 rounded-xl font-bold text-white transition-transform duration-100 active:scale-95 ${
              compact ? 'text-[11px] px-2.5 py-1.5' : 'text-xs px-3 py-2'
            }`}
            style={{ background: '#E8431E' }}
          >
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
            </svg>
            Réduire le texte à {Math.round(suggested * 100)} %
          </button>
        )}
      </div>
    </div>
  )
}
