/* ─── cvParser ────────────────────────────────────────────────────────────────
   Analyse le texte brut d'un ancien CV (PDF / DOCX / TXT) et en extrait
   des données exploitables par le formulaire.

   L'extraction est heuristique : elle vise à faire gagner du temps, pas à être
   parfaite. Chaque champ trouvé est signalé pour que l'utilisateur puisse
   vérifier et corriger avant application.

   Point d'entrée : parseCvText(rawText) → { data, found, stats }
─────────────────────────────────────────────────────────────────────────── */
import { createId } from './helpers'

/* ── Normalisation ────────────────────────────────────────────────────────── */

/** Retire les accents et passe en minuscules — pour comparer des titres. */
const deaccent = s =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

/** Nettoie une ligne : espaces multiples, puces, ponctuation en bord. */
const cleanLine = s =>
  s.replace(/\s+/g, ' ').trim()

const BULLET_RE = /^[-–—•·*▪▸►◦‣>»]\s*/
const isBullet  = l => BULLET_RE.test(l)
const stripBullet = l => l.replace(BULLET_RE, '').trim()

/* ── Titres de sections reconnus ──────────────────────────────────────────── */
const SECTION_HEADERS = [
  { key: 'summary',        words: ['profil', 'a propos', 'resume', 'objectif', 'objectif professionnel', 'projet professionnel', 'presentation', 'accroche', 'en bref', 'a propos de moi'] },
  { key: 'experience',     words: ['experience', 'experiences', 'experience professionnelle', 'experiences professionnelles', 'experiences pro', 'parcours professionnel', 'parcours', 'stages', 'stages et experiences', 'experiences et stages', 'emplois', 'work experience', 'employment'] },
  { key: 'education',      words: ['formation', 'formations', 'etudes', 'diplomes', 'diplome', 'scolarite', 'cursus', 'education', 'parcours scolaire', 'formation academique'] },
  { key: 'skills',         words: ['competences', 'competence', 'competences techniques', 'savoir faire', 'skills', 'aptitudes', 'competences cles', 'domaines de competences'] },
  { key: 'languages',      words: ['langues', 'langue', 'languages', 'langues vivantes'] },
  { key: 'certifications', words: ['certifications', 'certification', 'certificats', 'attestations', 'diplomes et certifications', 'permis et certifications'] },
  { key: 'qualities',      words: ['qualites', 'soft skills', 'savoir etre', 'qualites personnelles', 'atouts'] },
  { key: 'projects',       words: ['projets', 'projet', 'realisations', 'projets personnels', 'projets scolaires', 'centres d interet', 'centre d interet', 'centres d interets', 'loisirs', 'hobbies', 'interets', 'activites', 'benevolat'] },
]

/** Un titre de section ? → renvoie la clé, ou null. */
function matchSectionHeader(line) {
  const raw = cleanLine(line)
  if (!raw || raw.length > 45) return null
  // Une ligne à puce décrit toujours l'entrée en cours, jamais une nouvelle section
  if (isBullet(line)) return null

  // Enlève accents, ponctuation décorative et deux-points de fin
  const norm = deaccent(raw)
    .replace(/['’]/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (!norm) return null

  for (const { key, words } of SECTION_HEADERS) {
    if (words.includes(norm)) return key
  }
  /* Titre du type « EXPÉRIENCES PROFESSIONNELLES 2020-2024 » : on teste le préfixe.
     Le complément doit rester décoratif (dates, chiffres, tirets) — sinon une
     phrase comme « Projet scolaire en JavaScript » serait prise pour un titre. */
  for (const { key, words } of SECTION_HEADERS) {
    for (const w of words) {
      if (w.length < 6) continue
      if (norm === w) return key
      if (norm.startsWith(w + ' ') && /^[\d\s-]+$/.test(norm.slice(w.length + 1))) return key
    }
  }
  return null
}

/* ── Contacts ─────────────────────────────────────────────────────────────── */
const EMAIL_RE    = /[\w.+-]+@[\w-]+\.[\w.-]{2,}/
const PHONE_RE    = /(?:(?:\+|00)33\s?[\s.-]?[1-9]|0[1-9])(?:[\s.-]?\d{2}){4}/
const LINKEDIN_RE = /(?:https?:\/\/)?(?:[\w-]+\.)?linkedin\.com\/in\/[\w%-]+\/?/i
const GITHUB_RE   = /(?:https?:\/\/)?(?:www\.)?github\.com\/[\w-]+\/?/i
const POSTAL_RE   = /\b(\d{5})\s+([A-ZÀ-ÿ][\wÀ-ÿ'’-]+(?:[\s-][A-ZÀ-ÿ][\wÀ-ÿ'’-]+)*)/

/* ── Dates ────────────────────────────────────────────────────────────────── */
const MONTHS = 'janvier|janv|jan|fevrier|février|fevr|févr|fev|fév|mars|mar|avril|avr|mai|juin|juillet|juil|jui|aout|août|septembre|sept|sep|octobre|oct|novembre|nov|decembre|décembre|dec|déc'
const PRESENT = "present|présent|aujourd'hui|aujourd’hui|actuel|actuellement|en cours|ce jour|now|current"

const DATE_TOKEN = `(?:(?:${MONTHS})\\.?\\s*)?(?:\\d{1,2}[/.]\\s*)?(?:19|20)\\d{2}|(?:\\d{1,2}[/.](?:19|20)\\d{2})`
const RANGE_RE = new RegExp(
  `(${DATE_TOKEN})\\s*(?:-|–|—|\\bà\\b|\\bau\\b|\\bto\\b|\\bjusqu'à\\b)\\s*((?:${DATE_TOKEN})|(?:${PRESENT}))`,
  'i'
)
const SINGLE_RE = new RegExp(`(?:^|[\\s(\\[|·•])(${DATE_TOKEN})(?:$|[\\s)\\]|·•,])`, 'i')

/** Extrait une période d'une ligne. → { start, end, current, raw } | null */
function extractPeriod(line) {
  const m = RANGE_RE.exec(line)
  if (m) {
    const endRaw  = m[2].trim()
    const current = new RegExp(`^(?:${PRESENT})$`, 'i').test(endRaw)
    return {
      start:   tidyDate(m[1]),
      end:     current ? '' : tidyDate(endRaw),
      current,
      raw:     m[0],
    }
  }
  const s = SINGLE_RE.exec(line)
  if (s) return { start: tidyDate(s[1]), end: '', current: false, raw: s[1] }
  return null
}

/** Met une date en forme courte et lisible : « Sept. 2021 », « 2021 ». */
function tidyDate(d) {
  const t = cleanLine(d).replace(/\.$/, '')
  return t.charAt(0).toUpperCase() + t.slice(1)
}

/* ── Découpage en blocs ───────────────────────────────────────────────────── */

/**
 * Répartit les lignes du CV entre un bloc d'en-tête (avant tout titre)
 * et un bloc par section reconnue.
 */
function splitIntoBlocks(lines) {
  const head   = []
  const blocks = {}
  let current  = null

  for (const line of lines) {
    const key = matchSectionHeader(line)
    if (key) {
      current = key
      if (!blocks[current]) blocks[current] = []
      continue
    }
    if (current) blocks[current].push(line)
    else head.push(line)
  }
  return { head, blocks }
}

/* ── Découpage d'un bloc en entrées datées ────────────────────────────────── */

/**
 * Transforme un bloc (expériences ou formations) en entrées.
 * Gère les deux mises en page courantes :
 *   Titre / Société / Date / puces      ET      Date / Titre / Société / puces
 */
function splitEntries(blockLines) {
  const entries = []
  let current   = null
  let pending   = []          // lignes non datées en attente d'affectation

  const flushPendingToCurrent = () => {
    if (current && pending.length) {
      current.head.push(...pending)
      pending = []
    }
  }

  for (const line of blockLines) {
    if (isBullet(line)) {
      flushPendingToCurrent()
      if (current) current.body.push(stripBullet(line))
      continue
    }

    const period = extractPeriod(line)
    if (period) {
      // Les lignes en attente décrivent CETTE entrée (mise en page « Titre puis date »)
      current = { period, head: [...pending], body: [] }
      pending = []
      entries.push(current)

      // Reste de la ligne une fois la date retirée → souvent le poste
      const rest = cleanLine(
        line.replace(period.raw, ' ').replace(/[|·•—–-]+/g, ' ')
      ).replace(/^[\s:–—-]+/, '')   // « 2024 - 2026 : BTS SIO » → « BTS SIO »
      if (rest.length > 2) current.head.push(rest)
      continue
    }

    // Ligne longue après des puces → suite de la description
    if (current && current.body.length > 0 && line.length > 60) {
      current.body.push(line)
      continue
    }
    pending.push(line)
  }
  flushPendingToCurrent()

  return entries
}

/** Sépare « Poste — Entreprise » en deux si un séparateur est présent. */
function splitRole(text) {
  const m = /^(.{2,}?)\s*(?:[|•·]|\s[-–—]\s|,\s|\schez\s|\sat\s)\s*(.{2,})$/i.exec(text)
  if (m) return [cleanLine(m[1]), cleanLine(m[2])]
  return [cleanLine(text), '']
}

/* ── Extracteurs par section ──────────────────────────────────────────────── */

function parseExperience(blockLines) {
  return splitEntries(blockLines).map(e => {
    const head = e.head.filter(Boolean)
    let position = head[0] || ''
    let company  = head[1] || ''
    if (!company && position) {
      const [p, c] = splitRole(position)
      position = p
      company  = c
    }
    return {
      id: createId(),
      position:    position.slice(0, 120),
      company:     company.slice(0, 120),
      startDate:   e.period.start,
      endDate:     e.period.end,
      current:     e.period.current,
      description: e.body.join('\n').slice(0, 1200),
    }
  }).filter(e => e.position || e.company)
}

function parseEducation(blockLines) {
  return splitEntries(blockLines).map(e => {
    const head = e.head.filter(Boolean)
    let degree = head[0] || ''
    let school = head[1] || ''
    if (!school && degree) {
      const [d, s] = splitRole(degree)
      degree = d
      school = s
    }
    // Les puces d'une formation (mentions, options) rejoignent le diplôme
    if (!school && e.body.length) school = e.body[0]
    return {
      id: createId(),
      degree:    degree.slice(0, 140),
      school:    school.slice(0, 140),
      startDate: e.period.start,
      endDate:   e.period.end,
    }
  }).filter(e => e.degree || e.school)
}

/** Compétences / qualités : lignes ou items séparés par virgules, puces, slashs. */
function parseList(blockLines, max = 24) {
  const items = []
  for (const line of blockLines) {
    const base = stripBullet(line)
      // Retire un éventuel préfixe de catégorie « Langages : ... »
      .replace(/^[A-Za-zÀ-ÿ\s]{3,28}\s*:\s*/, '')
    for (const part of base.split(/[,;/•·|]|\s{3,}/)) {
      const v = cleanLine(part).replace(/[.]+$/, '')
      // On écarte les niveaux entre parenthèses et les items trop longs
      const clean = v.replace(/\s*\([^)]*\)\s*$/, '').trim()
      if (clean.length >= 2 && clean.length <= 40 && !EMAIL_RE.test(clean)) {
        items.push(clean)
      }
    }
  }
  return [...new Set(items)].slice(0, max)
}

const LEVEL_MAP = [
  [/\b(natif|native|maternelle|langue maternelle)\b/i, 'Natif'],
  [/\b(bilingue|bilingual)\b/i,                        'Bilingue'],
  [/\b(courant|fluent|c2|c1)\b/i,                      'Courant'],
  [/\b(avance|avancé|advanced|b2)\b/i,                 'Avancé'],
  [/\b(intermediaire|intermédiaire|intermediate|b1|a2)\b/i, 'Intermédiaire'],
  [/\b(debutant|débutant|notions|beginner|scolaire|a1)\b/i, 'Débutant'],
]

function parseLanguages(blockLines) {
  const out = []
  for (const raw of blockLines) {
    const line = stripBullet(raw)
    if (!line) continue
    // « Anglais : B2 », « Anglais — Courant », « Anglais (C1) »
    const m = /^([A-Za-zÀ-ÿ'’\s-]{3,30}?)\s*(?::|-|–|—|\(|\s{2,})\s*(.+?)\)?$/.exec(line)
    const name  = cleanLine(m ? m[1] : line)
    const levelSrc = m ? m[2] : line
    if (name.length < 3 || name.length > 30) continue

    let level = 'Courant'
    for (const [re, val] of LEVEL_MAP) {
      if (re.test(levelSrc)) { level = val; break }
    }
    out.push({ id: createId(), language: name, level })
  }
  return out.slice(0, 8)
}

function parseCertifications(blockLines) {
  return blockLines.map(raw => {
    const line = stripBullet(raw)
    if (line.length < 3) return null
    const period = extractPeriod(line)
    const withoutDate = period ? cleanLine(line.replace(period.raw, ' ')) : line
    const [name, organization] = splitRole(withoutDate)
    return {
      id: createId(),
      name:         name.slice(0, 120),
      organization: organization.slice(0, 120),
      date:         period ? (period.end || period.start) : '',
    }
  }).filter(c => c && c.name).slice(0, 10)
}

function parseProjects(blockLines) {
  const out = []
  let current = null
  for (const raw of blockLines) {
    const line = stripBullet(raw)
    if (!line) continue

    /* Une puce, ou une ligne longue, décrit le projet précédent.
       Une ligne courte sans puce ouvre un nouveau projet — ce qui couvre
       aussi les listes de centres d'intérêt, un par ligne. */
    const isDescription = current && (isBullet(raw) || line.length > 70)

    if (isDescription) {
      current.description = cleanLine(`${current.description} ${line}`).slice(0, 500)
    } else {
      current = { id: createId(), name: line.slice(0, 120), description: '', link: '' }
      out.push(current)
    }
    const url = /(https?:\/\/\S+)/.exec(line)
    if (url && current) current.link = url[1]
  }
  return out.slice(0, 8)
}

/* ── En-tête : nom, titre, ville ──────────────────────────────────────────── */

/** Une ligne qui ressemble à un nom complet ? */
function looksLikeName(line) {
  const l = cleanLine(line)
  if (l.length < 4 || l.length > 45) return false
  if (/\d/.test(l)) return false
  if (EMAIL_RE.test(l) || PHONE_RE.test(l) || /https?:|@|www\./i.test(l)) return false
  const words = l.split(/[\s-]+/).filter(Boolean)
  if (words.length < 2 || words.length > 4) return false
  // Chaque mot commence par une majuscule (ou tout est en capitales)
  return words.every(w => /^[A-ZÀ-Ý]/.test(w))
}

function parseHead(headLines, fullText) {
  const personal = {}

  const email = EMAIL_RE.exec(fullText)
  if (email) personal.email = email[0]

  const phone = PHONE_RE.exec(fullText)
  if (phone) personal.phone = cleanLine(phone[0])

  const li = LINKEDIN_RE.exec(fullText) || GITHUB_RE.exec(fullText)
  if (li) personal.linkedin = li[0].replace(/^https?:\/\//, '').replace(/\/$/, '')

  // Nom : première ligne plausible de l'en-tête
  const nameIdx = headLines.findIndex(looksLikeName)
  if (nameIdx !== -1) {
    const parts = cleanLine(headLines[nameIdx]).split(/\s+/)
    personal.firstName = parts[0]
    personal.lastName  = parts.slice(1).join(' ')
  }

  // Titre : ligne suivante non-contact, ni trop longue
  for (let i = nameIdx + 1; i < headLines.length && i <= nameIdx + 4; i++) {
    const l = cleanLine(headLines[i])
    if (!l || l.length > 70) continue
    if (EMAIL_RE.test(l) || PHONE_RE.test(l) || LINKEDIN_RE.test(l)) continue
    if (POSTAL_RE.test(l)) continue
    if (/^\d/.test(l)) continue
    personal.title = l
    break
  }

  // Ville : via code postal, sinon ligne courte sans chiffre après les contacts
  const postal = POSTAL_RE.exec(fullText)
  if (postal) {
    personal.city = cleanLine(postal[2])
  } else {
    for (const raw of headLines) {
      const l = cleanLine(raw)
      // « Lyon (69) », « Paris », « Bordeaux, France »
      const m = /^([A-ZÀ-Ý][\wÀ-ÿ'’-]+(?:[\s-][A-ZÀ-Ý]?[\wÀ-ÿ'’-]+)?)(?:\s*\(\d{2,5}\)|,\s*France)?$/.exec(l)
      if (m && l.length <= 30 && !looksLikeName(l) && l !== personal.title) {
        personal.city = cleanLine(m[1])
        break
      }
    }
  }

  return personal
}

/* ── Point d'entrée ───────────────────────────────────────────────────────── */

/**
 * @param  {string} rawText  Texte brut extrait du fichier.
 * @return {{ data: object, found: string[], stats: object }}
 *         data  : fragments de cvData à fusionner (seulement ce qui a été trouvé)
 *         found : libellés lisibles de ce qui a été détecté
 */
export function parseCvText(rawText) {
  const text = (rawText || '')
    .replace(/\r\n?/g, '\n')
    .replace(/ /g, ' ')
    .replace(/[\t ]+/g, ' ')

  const lines = text
    .split('\n')
    .map(cleanLine)
    .filter(l => l.length > 0)

  const { head, blocks } = splitIntoBlocks(lines)

  const data  = {}
  const found = []

  /* Informations personnelles */
  const personal = parseHead(head, text)
  if (Object.keys(personal).length) {
    data.personal = personal
    const labels = {
      firstName: 'prénom', lastName: 'nom', title: 'titre',
      email: 'email', phone: 'téléphone', city: 'ville', linkedin: 'LinkedIn',
    }
    const detected = Object.keys(personal).map(k => labels[k]).filter(Boolean)
    if (detected.length) found.push(`Coordonnées : ${detected.join(', ')}`)
  }

  /* Résumé */
  if (blocks.summary?.length) {
    const s = blocks.summary.map(stripBullet).join(' ')
    const v = cleanLine(s).slice(0, 800)
    if (v.length > 15) {
      data.summary = v
      found.push('Résumé / objectif professionnel')
    }
  }

  /* Expériences */
  if (blocks.experience?.length) {
    const xp = parseExperience(blocks.experience)
    if (xp.length) {
      data.experience = xp
      found.push(`${xp.length} expérience${xp.length > 1 ? 's' : ''}`)
    }
  }

  /* Formations */
  if (blocks.education?.length) {
    const ed = parseEducation(blocks.education)
    if (ed.length) {
      data.education = ed
      found.push(`${ed.length} formation${ed.length > 1 ? 's' : ''}`)
    }
  }

  /* Compétences */
  if (blocks.skills?.length) {
    const sk = parseList(blocks.skills)
    if (sk.length) {
      data.skills = sk
      found.push(`${sk.length} compétence${sk.length > 1 ? 's' : ''}`)
    }
  }

  /* Qualités */
  if (blocks.qualities?.length) {
    const q = parseList(blocks.qualities, 8)
    if (q.length) {
      data.qualities = q
      found.push(`${q.length} qualité${q.length > 1 ? 's' : ''}`)
    }
  }

  /* Langues */
  if (blocks.languages?.length) {
    const la = parseLanguages(blocks.languages)
    if (la.length) {
      data.languages = la
      found.push(`${la.length} langue${la.length > 1 ? 's' : ''}`)
    }
  }

  /* Certifications */
  if (blocks.certifications?.length) {
    const ce = parseCertifications(blocks.certifications)
    if (ce.length) {
      data.certifications = ce
      found.push(`${ce.length} certification${ce.length > 1 ? 's' : ''}`)
    }
  }

  /* Projets / centres d'intérêt */
  if (blocks.projects?.length) {
    const pr = parseProjects(blocks.projects)
    if (pr.length) {
      data.projects = pr
      found.push(`${pr.length} projet${pr.length > 1 ? 's' : ''} / centre${pr.length > 1 ? 's' : ''} d'intérêt`)
    }
  }

  return {
    data,
    found,
    stats: {
      lines:           lines.length,
      characters:      text.length,
      sectionsMatched: Object.keys(blocks),
    },
  }
}

/**
 * Fusionne les données extraites dans le cvData courant.
 * Ne remplace que ce qui a été détecté ; laisse le reste intact.
 */
export function mergeParsedData(currentData, parsed) {
  const next = { ...currentData }

  if (parsed.personal) {
    next.personal = { ...currentData.personal }
    for (const [k, v] of Object.entries(parsed.personal)) {
      if (v) next.personal[k] = v
    }
  }
  for (const key of ['summary', 'experience', 'education', 'skills', 'qualities', 'projects', 'certifications', 'languages']) {
    if (parsed[key] !== undefined) next[key] = parsed[key]
  }
  return next
}
