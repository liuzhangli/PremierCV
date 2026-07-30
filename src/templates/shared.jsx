/* ─── Kit partagé des templates ────────────────────────────────────────────────
   Petits blocs réutilisés par les 10 modèles de CV, pour que l'ajout d'un champ
   ou d'un style de puce se fasse à un seul endroit.

   INK : toutes les polices des CV sont noires (demande utilisateur).
   Les seules exceptions sont les textes posés sur un fond sombre ou coloré,
   qui restent blancs — sinon ils deviendraient illisibles.
─────────────────────────────────────────────────────────────────────────── */

export const INK = '#000000'

/* ── Styles de puces ───────────────────────────────────────────────────────
   Rendu « à la main » (span + texte) plutôt que list-style-type : html2canvas
   n'imprime pas les marqueurs CSS de façon fiable dans le PDF.
─────────────────────────────────────────────────────────────────────────── */
export const BULLET_STYLES = [
  { id: 'disc',   label: 'Rond plein', glyph: '●', preview: '●' },
  { id: 'circle', label: 'Rond vide',  glyph: '○', preview: '○' },
  { id: 'square', label: 'Carré',      glyph: '■', preview: '■' },
  { id: 'dash',   label: 'Tiret',      glyph: '–', preview: '–' },
  { id: 'none',   label: 'Aucune',     glyph: '',  preview: '¶' },
]

const GLYPHS = Object.fromEntries(BULLET_STYLES.map(b => [b.id, b.glyph]))

/* Retire une puce déjà tapée par l'utilisateur : elle serait doublée. */
export function descriptionLines(text) {
  return (text || '')
    .split('\n')
    .map(l => l.replace(/^\s*[-•·▪◦*–—]\s*/, '').trim())
    .filter(Boolean)
}

/**
 * Liste à puces d'une zone de description.
 * @param text     contenu brut du textarea (une ligne = un point)
 * @param bullet   'disc' | 'circle' | 'square' | 'dash' | 'none'
 * @param size     taille de police déjà multipliée par fontScale
 * @param color    couleur du texte (noir par défaut)
 * @param marker   couleur de la puce (permet une puce à la couleur d'accent)
 */
export function BulletList({
  text,
  bullet = 'disc',
  size = 11,
  color = INK,
  marker,
  lineHeight = 1.55,
  gap = 3,
  style,
}) {
  const lines = descriptionLines(text)
  if (lines.length === 0) return null

  const glyph = GLYPHS[bullet] ?? GLYPHS.disc

  /* Sans puce : de simples paragraphes, sans retrait */
  if (!glyph) {
    return (
      <div style={style}>
        {lines.map((line, i) => (
          <p key={i} style={{ margin: i ? `${gap}px 0 0` : 0, fontSize: size + 'px', color, lineHeight }}>
            {line}
          </p>
        ))}
      </div>
    )
  }

  /* Le carré et le rond plein sont des glyphes larges : on les réduit un peu
     pour qu'ils ne dominent pas la ligne de texte. */
  const markerSize = bullet === 'square' ? size * 0.55
                   : bullet === 'dash'   ? size
                   : size * 0.62

  return (
    <div style={style}>
      {lines.map((line, i) => (
        <div
          key={i}
          style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', marginTop: i ? `${gap}px` : 0 }}
        >
          <span
            style={{
              fontSize: markerSize + 'px',
              lineHeight,
              color: marker || color,
              flexShrink: 0,
              /* aligne visuellement le glyphe sur la première ligne de texte */
              transform: bullet === 'dash' ? 'none' : `translateY(${size * 0.28}px)`,
              width: size * 0.5 + 'px',
            }}
          >
            {glyph}
          </span>
          <span style={{ fontSize: size + 'px', color, lineHeight, flex: 1, minWidth: 0 }}>
            {line}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ── Ligne « lieu · dates » ────────────────────────────────────────────────
   Assemble les fragments non vides avec un séparateur, sans point isolé
   quand une seule valeur est renseignée.
─────────────────────────────────────────────────────────────────────────── */
export function joinMeta(parts, sep = ' · ') {
  return parts.filter(p => p && String(p).trim()).join(sep)
}

/** Plage de dates « 2022 – 2024 », « 2022 – Présent », « 2024 ». */
export function dateRange(startDate, endDate, current) {
  const end = current ? 'Présent' : endDate
  if (startDate && end) return `${startDate} – ${end}`
  return startDate || end || ''
}

/* ── Accès tolérant aux nouvelles sections ────────────────────────────────
   Les jeux de données d'exemple (aperçus du sélecteur, pages SEO) ont été
   écrits avant l'ajout de ces sections : sans ce garde-fou, un `.some()` sur
   `undefined` casserait le rendu de l'aperçu.
─────────────────────────────────────────────────────────────────────────── */
export function getExtracurricular(cvData) {
  return (cvData.extracurricular || []).filter(e => e.role || e.organization)
}

export function getCustomSections(cvData) {
  return (cvData.custom || [])
    .map(sec => ({ ...sec, items: (sec.items || []).filter(it => it.title || it.subtitle) }))
    .filter(sec => sec.items.length > 0)
}
