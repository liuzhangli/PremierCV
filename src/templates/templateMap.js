/* ─── Registre central de tous les templates ──────────────────────────────────
   Importé par CVPreview (export PDF) et LivePreviewPanel (aperçu live).
   Pour ajouter un template : importer le composant et l'ajouter ici.
─────────────────────────────────────────────────────────────────────────── */
import ModerneTemplate       from './ModerneTemplate'
import MinimalisteTemplate   from './MinimalisteTemplate'
import AlternanceTemplate    from './AlternanceTemplate'
import ParcoursupTemplate    from './ParcoursupTemplate'
import JobEtudiantTemplate   from './JobEtudiantTemplate'
import PremierEmploiTemplate from './PremierEmploiTemplate'
import LyceeProTemplate      from './LyceeProTemplate'
import BTSTemplate           from './BTSTemplate'
import STMGTemplate          from './STMGTemplate'

export const templateMap = {
  // ── Généralistes ──────────────────────────────────────
  moderne:       ModerneTemplate,
  minimaliste:   MinimalisteTemplate,
  // ── Alternance ────────────────────────────────────────
  alternance:    AlternanceTemplate,
  // ── Débutants ─────────────────────────────────────────
  parcoursup:    ParcoursupTemplate,
  etudiant:      JobEtudiantTemplate,
  premieremploi: PremierEmploiTemplate,
  lyceepro:      LyceeProTemplate,
  bts:           BTSTemplate,
  stmg:          STMGTemplate,
}
