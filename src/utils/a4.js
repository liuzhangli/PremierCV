/* ─── Contrainte « une seule page A4 » ────────────────────────────────────────
   Un CV doit tenir sur une page. Ce module centralise la mesure du dépassement
   et le calcul de la taille de police qui permettrait de rentrer dans la page.

   Repères :
     · Les modèles sont dessinés sur 794 px de large = 210 mm.
     · Une page A4 fait donc 794 × 297 / 210 = 1122,94 px de haut.
       On arrondit à 1123 px : c'est le minHeight de tous les modèles, et donc
       la hauteur d'un CV qui ne déborde pas.
     · Pour la capture PDF on prend l'arrondi inférieur (1122 px). html2pdf
       calcule la hauteur de page en pixels avec un Math.floor : un seul pixel
       de trop suffit à créer une deuxième page blanche.
─────────────────────────────────────────────────────────────────────────── */
import { useState, useEffect, useLayoutEffect, useCallback } from 'react'

export const A4_WIDTH_PX  = 794
export const A4_HEIGHT_PX = 1123

/** Hauteur exacte capturée à l'export : jamais plus d'une page. */
export const A4_CAPTURE_HEIGHT_PX = Math.floor(A4_WIDTH_PX * (297 / 210)) // 1122

/* Bornes du curseur de taille de police (identiques à CVStyleControls). */
export const FONT_SCALE_MIN  = 0.75
export const FONT_SCALE_STEP = 0.05

/**
 * Taille de police qui ferait tenir le contenu sur une page.
 * Le texte n'est pas le seul contributeur à la hauteur (marges, filets…),
 * donc on retire un cran supplémentaire pour ne pas proposer une valeur
 * qui déborderait encore de quelques pixels.
 *
 * @returns {number|null} l'échelle proposée, ou null si même le minimum ne suffit pas
 */
export function suggestFontScale(currentScale, contentHeightPx) {
  if (contentHeightPx <= A4_HEIGHT_PX) return null

  const ratio  = A4_HEIGHT_PX / contentHeightPx
  const raw    = currentScale * ratio
  const capped = Math.floor(raw / FONT_SCALE_STEP) * FONT_SCALE_STEP - FONT_SCALE_STEP

  const suggested = Math.round(capped * 100) / 100
  return suggested >= FONT_SCALE_MIN ? suggested : null
}

/**
 * Mesure la hauteur réelle d'un élément et la compare à une page A4.
 *
 * La mesure est refaite après chaque rendu, pas seulement via ResizeObserver :
 * l'observer ne délivre ses callbacks que lorsque la page produit des frames,
 * donc rien n'arrive si l'onglet n'est pas affiché. Comme le composant se
 * re-rend à chaque frappe, mesurer au rendu est à la fois plus fiable et
 * immédiat. L'observer reste utile pour ce qui bouge sans nouveau rendu :
 * chargement des polices, d'une photo…
 */
export function useA4Overflow(ref) {
  const [heightPx, setHeightPx] = useState(A4_HEIGHT_PX)

  const measure = useCallback(() => {
    const el = ref.current
    if (!el) return
    /* Comparaison avant setState : sans ça, une mesure identique relancerait
       un rendu à chaque passage et on bouclerait indéfiniment. */
    setHeightPx(prev => (prev === el.scrollHeight ? prev : el.scrollHeight))
  }, [ref])

  useLayoutEffect(measure)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref, measure])

  const overflowPx = Math.max(0, heightPx - A4_HEIGHT_PX)

  return {
    heightPx,
    overflowPx,
    isOverflowing: overflowPx > 0,
    /* Part de page en trop, pour un message compréhensible (« 12 % de trop »). */
    overflowPercent: Math.round((overflowPx / A4_HEIGHT_PX) * 100),
  }
}
