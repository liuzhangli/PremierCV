/* ─── AntMascot — Fourmix, mascotte de progression ────────────────────────────
   Accompagne l'utilisateur pendant la création du CV.
   Évolue visuellement de décontractée (état 0) à costume complet (état 4).
   Desktop (md+) : carte fixe bas-gauche.  Mobile : FAB bas-droite avec toggle.
   Couleurs coordonnées avec le logo orange de la fourmi.
─────────────────────────────────────────────────────────────────────────── */
import { useState, useEffect, useMemo, useRef } from 'react'

/* ══ Score de progression 0-100 ═════════════════════════════════════════════ */
function computeProgress(cvData) {
  const { personal, summary, experience, education, skills } = cvData
  let score = 0
  if (personal.firstName)                             score += 10
  if (personal.lastName)                              score += 10
  if (personal.email)                                 score +=  8
  if (personal.phone)                                 score +=  4
  if (personal.title)                                 score +=  8
  if ((summary || '').trim().length > 15)             score += 10
  if (experience.some(e => e.position && e.company))  score += 25
  if (education.some(e => e.degree || e.school))      score += 15
  if (skills.length >= 3)                             score += 10
  else if (skills.length > 0)                         score +=  5
  return Math.min(100, score)
}

/* ══ Message contextuel — ce qui manque vraiment ════════════════════════════ */
function getContextualMessage(cvData, progress) {
  const { personal, summary, experience, education, skills } = cvData
  if (progress === 0)
    return "Salut ! Je suis Fourmix 👋 Remplis ton CV, je t'aide !"
  if (!personal.firstName || !personal.lastName)
    return "Commence par ton prénom et ton nom !"
  if (!personal.email)
    return "N'oublie pas ton email de contact ✉️"
  if (!personal.title)
    return "Quel poste tu recherches ? 🎯"
  if (!(summary || '').trim() || (summary || '').trim().length < 15)
    return "Une bonne accroche attire les recruteurs ✨"
  if (!experience.some(e => e.position || e.company))
    return "Parle de tes expériences ou stages 💼"
  if (!education.some(e => e.degree || e.school))
    return "Mentionne ta formation ou tes diplômes 🎓"
  if (skills.length < 3)
    return "Ajoute au moins 3 compétences clés 🛠️"
  if (progress < 80)
    return "Encore un petit effort, tu y es presque ! 🔥"
  return "Félicitations ! Ton CV est prêt à briller ! ⬇️"
}

/* ══ État visuel 0-4 selon la progression ══════════════════════════════════ */
function getVisualState(progress) {
  if (progress < 15)  return 0   // Décontractée
  if (progress < 35)  return 1   // Avec un crayon
  if (progress < 55)  return 2   // Avec un document
  if (progress < 80)  return 3   // Avec une cravate
  return 4                        // Costume complet
}

const STATE_LABELS = [
  "Prêt à commencer",
  "Au travail ! ✏️",
  "Bon travail ! 📄",
  "Presque pro ! 👔",
  "Fourmix est pro ! 🎉",
]

/* ══ SVG de la fourmi — style cohérent avec le logo orange ══════════════════
   Viewbox 0 0 95 110 — même palette orange que /ant.svg
═══════════════════════════════════════════════════════════════════════════ */
function AntSVG({ state, size = 76 }) {
  const R    = '#F47B36'   // rust  — couleur principale (logo)
  const D    = '#D9621C'   // rust-dark — ombres/contours
  const DARK = '#1a1818'   // œil, sourire

  const bigSmile = state >= 4

  return (
    <svg
      viewBox="0 0 95 112"
      width={size}
      height={Math.round(size * 112 / 95)}
      style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 4px 8px rgba(90,40,10,0.20))' }}
    >
      {/* ── Antennes ── */}
      <path d="M39 20 C35 11 29 5 22 2"  stroke={R} strokeWidth="4"   fill="none" strokeLinecap="round"/>
      <circle cx="21" cy="2"  r="4" fill={R}/>
      <path d="M55 20 C59 11 65 5 72 2"  stroke={R} strokeWidth="4"   fill="none" strokeLinecap="round"/>
      <circle cx="73" cy="2"  r="4" fill={R}/>

      {/* ── Tête ── */}
      <circle cx="47" cy="30" r="22" fill={R}/>
      {/* Reflet brillant (style logo) */}
      <ellipse cx="39" cy="22" rx="9" ry="6" fill="white" opacity="0.24"/>

      {/* Yeux */}
      <circle cx="40"  cy="29" r="7"   fill="white"/>
      <circle cx="54"  cy="29" r="7"   fill="white"/>
      <circle cx="41.5" cy="29" r="3.8" fill={DARK}/>
      <circle cx="55.5" cy="29" r="3.8" fill={DARK}/>
      <circle cx="40.5" cy="27.2" r="1.5" fill="white"/>
      <circle cx="54.5" cy="27.2" r="1.5" fill="white"/>

      {/* Bouche */}
      {bigSmile
        ? <path d="M36 40 Q47 49 58 40" stroke={DARK} strokeWidth="2.2" fill="none" strokeLinecap="round"/>
        : <path d="M38 39 Q47 46 56 39" stroke={DARK} strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      }

      {/* ── Lunettes (état 4 seulement) ── */}
      {state === 4 && (
        <g opacity="0.85" strokeWidth="1.6" stroke={DARK} fill="none">
          <circle cx="40"  cy="29" r="8.5"/>
          <circle cx="54"  cy="29" r="8.5"/>
          <line   x1="48.5" y1="29" x2="45.5" y2="29"/>
          <line   x1="31.5" y1="26" x2="28"   y2="24"/>
          <line   x1="62.5" y1="26" x2="66"   y2="24"/>
        </g>
      )}

      {/* ── Cou ── */}
      <rect x="43.5" y="50" width="7" height="7" fill={D} rx="3"/>

      {/* ── Thorax ── */}
      <ellipse cx="47" cy="67" rx="15" ry="13" fill={R}/>
      <ellipse cx="41" cy="61" rx="7"  ry="4.5" fill="white" opacity="0.14"/>

      {/* ── Cravate (états 3 & 4) ── */}
      {state >= 3 && (
        <>
          <polygon points="47,53 44,57 47,78 50,57" fill={state === 4 ? '#1E3A5F' : '#2C2C2C'}/>
          <polygon points="44.5,52 49.5,52 47,56" fill={state === 4 ? '#152E4D' : '#1a1a1a'}/>
          {state === 4 && (
            <line x1="46.2" y1="60" x2="47.8" y2="68" stroke="rgba(255,255,255,0.30)" strokeWidth="1.5"/>
          )}
        </>
      )}

      {/* ── Veston (état 4) ── */}
      {state === 4 && (
        <>
          {/* Corps du veston */}
          <path
            d="M33 62 Q38 73 47 73 Q56 73 61 62 L59 59 Q54 68 47 68 Q40 68 35 59 Z"
            fill="#1E3A5F" opacity="0.92"
          />
          {/* Revers gauche */}
          <path d="M35 59 L41 57 L43 64 L37 67 Z" fill="#25487A" opacity="0.92"/>
          {/* Revers droit */}
          <path d="M59 59 L53 57 L51 64 L57 67 Z" fill="#25487A" opacity="0.92"/>
          {/* Chemise */}
          <rect x="45" y="54" width="4" height="9" fill="white" rx="1.5" opacity="0.95"/>
        </>
      )}

      {/* ── Pattes gauches (toujours présentes) ── */}
      <path d="M33 62 Q23 56 14 53" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M32 69 Q21 69 12 71" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M33 75 Q23 80 16 87" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>

      {/* ── Bras / pattes droits — varient selon l'état ── */}
      {state === 0 && (
        /* Décontractée — bras posés, légèrement relevé */
        <>
          <path d="M61 62 Q71 56 80 53" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
          <path d="M62 69 Q73 69 82 71" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
          <path d="M61 75 Q71 80 78 87" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
        </>
      )}

      {state === 1 && (
        /* Crayon — bras droit levé tenant un crayon */
        <>
          <path d="M61 60 Q70 50 76 40" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
          {/* Crayon */}
          <g transform="rotate(-28 76 37)">
            <rect x="73" y="22" width="6" height="20" fill="#F5C518" rx="1.5"/>
            <polygon points="73,42 79,42 76,48" fill="#FAE9B4"/>
            <rect x="73" y="22" width="6" height="4.5" fill="#E8B4B8" rx="1.5 1.5 0 0"/>
            <line x1="73" y1="38" x2="79" y2="38" stroke={D} strokeWidth="0.8" opacity="0.4"/>
            <line x1="73" y1="33" x2="79" y2="33" stroke="#D4A81A" strokeWidth="0.8" opacity="0.3"/>
          </g>
          <path d="M62 69 Q73 69 82 71" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
          <path d="M61 75 Q71 80 78 87" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
        </>
      )}

      {state === 2 && (
        /* Document — bras avancé tenant une feuille */
        <>
          <path d="M61 65 Q72 66 80 66" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
          {/* Feuille de papier */}
          <rect x="78" y="53" width="19" height="26" fill="white" stroke="#E6DBC9" strokeWidth="1.5" rx="3"/>
          <line x1="82" y1="59" x2="94" y2="59" stroke="#8B8070" strokeWidth="1.1" opacity="0.5"/>
          <line x1="82" y1="63" x2="94" y2="63" stroke="#8B8070" strokeWidth="1.1" opacity="0.5"/>
          <line x1="82" y1="67" x2="94" y2="67" stroke="#8B8070" strokeWidth="1.1" opacity="0.5"/>
          <line x1="82" y1="71" x2="89" y2="71" stroke="#8B8070" strokeWidth="1.1" opacity="0.5"/>
          <path d="M62 69 Q73 69 82 71" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
          <path d="M61 75 Q71 80 78 87" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
        </>
      )}

      {state === 3 && (
        /* Cravate — posture confiante */
        <>
          <path d="M61 62 Q71 56 80 53" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
          <path d="M62 69 Q73 69 82 71" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
          <path d="M61 75 Q71 80 78 87" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
        </>
      )}

      {state === 4 && (
        /* Costume complet — mallette à la main */
        <>
          <path d="M61 70 Q70 76 78 80" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
          {/* Mallette */}
          <rect x="77" y="76" width="19" height="15" fill="#5C3D2E" rx="3" stroke={D} strokeWidth="1.2"/>
          <rect x="83" y="73" width="7"  height="5"  fill="none" stroke={D} strokeWidth="2" rx="2.5"/>
          <line x1="77" y1="83.5" x2="96" y2="83.5" stroke={D} strokeWidth="1" opacity="0.55"/>
          <rect x="85.5" y="81.5" width="4" height="5" fill={R} rx="1.5" opacity="0.85"/>
          {/* Autres pattes */}
          <path d="M61 62 Q71 56 80 53" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
          <path d="M61 75 Q71 80 78 87" stroke={R} strokeWidth="5" fill="none" strokeLinecap="round"/>
        </>
      )}

      {/* ── Abdomen (le plus grand segment, comme dans le logo) ── */}
      <ellipse cx="42" cy="98" rx="18" ry="13" fill={R}/>
      <ellipse cx="35" cy="90" rx="9"  ry="5.5" fill="white" opacity="0.20"/>
      {/* Connecteur thorax–abdomen */}
      <path d="M44 78 Q41 86 41 93" stroke={R} strokeWidth="6" fill="none" strokeLinecap="round"/>
    </svg>
  )
}

/* ══ Bulle de dialogue ══════════════════════════════════════════════════════ */
function SpeechBubble({ text, onDismiss, tailDir = 'bottom' }) {
  return (
    <div style={{ position: 'relative', width: '162px', flexShrink: 0 }}>
      <div
        style={{
          background: 'white',
          border: '1.5px solid #E6DBC9',
          borderRadius: '16px',
          padding: '10px 28px 10px 12px',
          boxShadow: '0 4px 18px rgba(90,60,30,0.14)',
          position: 'relative',
        }}
      >
        {/* Bouton fermer */}
        <button
          onClick={onDismiss}
          style={{
            position: 'absolute', top: '6px', right: '7px',
            width: '18px', height: '18px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#8B8070', fontSize: '10px', lineHeight: 1,
            borderRadius: '50%', padding: 0,
            transition: 'color 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#F47B36'}
          onMouseLeave={e => e.currentTarget.style.color = '#8B8070'}
          aria-label="Masquer Fourmix"
        >
          ✕
        </button>
        {/* Nom */}
        <p style={{ fontSize: '9px', fontWeight: 800, color: '#F47B36', letterSpacing: '0.6px', textTransform: 'uppercase', margin: '0 0 3px 0', fontFamily: 'Nunito, sans-serif' }}>
          Fourmix
        </p>
        {/* Message */}
        <p style={{ fontSize: '11.5px', fontWeight: 700, color: '#3A332B', lineHeight: 1.45, margin: 0, fontFamily: 'Nunito, sans-serif' }}>
          {text}
        </p>
      </div>

      {/* Queue de bulle vers le bas (desktop — ant en dessous) */}
      {tailDir === 'bottom' && (
        <div style={{
          position: 'absolute', bottom: '-9px', left: '50%',
          transform: 'translateX(-50%)',
          width: 0, height: 0,
          borderLeft: '9px solid transparent',
          borderRight: '9px solid transparent',
          borderTop: '9px solid white',
          filter: 'drop-shadow(0 2px 0 #E6DBC9)',
        }}/>
      )}

      {/* Queue de bulle vers le bas (mobile FAB — ant en dessous) */}
      {tailDir === 'bottom-center' && (
        <div style={{
          position: 'absolute', bottom: '-9px', left: '50%',
          transform: 'translateX(-50%)',
          width: 0, height: 0,
          borderLeft: '9px solid transparent',
          borderRight: '9px solid transparent',
          borderTop: '9px solid white',
          filter: 'drop-shadow(0 2px 0 #E6DBC9)',
        }}/>
      )}
    </div>
  )
}

/* ══ Composant principal ════════════════════════════════════════════════════ */
export default function AntMascot({ cvData }) {
  const progress    = useMemo(() => computeProgress(cvData), [cvData])
  const visualState = getVisualState(progress)
  const message     = getContextualMessage(cvData, progress)

  const [dismissed,  setDismissed]  = useState(false)
  const [bounce,     setBounce]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const prevState = useRef(visualState)

  /* Déclenche l'animation et ouvre la bulle mobile au changement d'état */
  useEffect(() => {
    if (prevState.current !== visualState) {
      prevState.current = visualState
      setBounce(true)
      setMobileOpen(true)
      const t = setTimeout(() => setBounce(false), 650)
      return () => clearTimeout(t)
    }
  }, [visualState])

  if (dismissed) return null

  return (
    <>
      {/* ══════════════════════════════════════════════════════════════
          DESKTOP (md+) — carte fixe en bas à gauche
      ══════════════════════════════════════════════════════════════ */}
      <div
        className="hidden md:flex flex-col items-center gap-2.5"
        style={{
          position: 'fixed',
          bottom: '20px',
          left: '18px',
          zIndex: 40,
          userSelect: 'none',
        }}
      >
        {/* Bulle de dialogue */}
        <SpeechBubble text={message} onDismiss={() => setDismissed(true)} tailDir="bottom" />

        {/* Fourmi + points de progression */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '5px',
            animation: bounce ? 'mascotBounce 0.6s cubic-bezier(0.36,0.07,0.19,0.97)' : 'none',
          }}
        >
          <AntSVG state={visualState} size={72} />

          {/* 5 points de progression */}
          <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
            {[0, 1, 2, 3, 4].map(i => (
              <div
                key={i}
                title={STATE_LABELS[i]}
                style={{
                  width:         i <= visualState ? '9px' : '6px',
                  height:        i <= visualState ? '9px' : '6px',
                  borderRadius:  '50%',
                  background:    i <= visualState ? '#F47B36' : '#E6DBC9',
                  transition:    'all 0.35s cubic-bezier(0.34,1.4,0.64,1)',
                  flexShrink:    0,
                }}
              />
            ))}
          </div>

          {/* Libellé de l'état */}
          <p style={{
            fontSize: '9.5px', fontWeight: 800, color: '#8B8070',
            letterSpacing: '0.3px', textAlign: 'center',
            fontFamily: 'Nunito, sans-serif', margin: 0,
          }}>
            {STATE_LABELS[visualState]}
          </p>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          MOBILE (<md) — FAB circulaire en bas à droite + bulle toggle
      ══════════════════════════════════════════════════════════════ */}
      <div
        className="flex md:hidden flex-col items-center gap-2"
        style={{
          position: 'fixed',
          bottom: '16px',
          right: '16px',
          zIndex: 40,
          userSelect: 'none',
        }}
      >
        {/* Bulle (affichée si mobileOpen) */}
        {mobileOpen && (
          <div style={{ animation: 'mascotFadeIn 0.22s ease', marginBottom: '2px' }}>
            <SpeechBubble text={message} onDismiss={() => setDismissed(true)} tailDir="bottom-center" />
          </div>
        )}

        {/* Bouton FAB — tape pour toggle la bulle */}
        <button
          onClick={() => setMobileOpen(o => !o)}
          style={{
            width: '54px', height: '54px',
            borderRadius: '50%',
            background: 'white',
            border: '2px solid #E6DBC9',
            boxShadow: '0 4px 16px rgba(90,60,30,0.20)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', padding: '5px',
            transition: 'transform 0.15s ease, box-shadow 0.15s ease',
            animation: bounce ? 'mascotBounce 0.6s cubic-bezier(0.36,0.07,0.19,0.97)' : 'none',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'scale(1.08)'
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(90,60,30,0.26)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'scale(1)'
            e.currentTarget.style.boxShadow = '0 4px 16px rgba(90,60,30,0.20)'
          }}
          aria-label={mobileOpen ? 'Masquer Fourmix' : 'Afficher Fourmix'}
        >
          <AntSVG state={visualState} size={38} />
        </button>
      </div>
    </>
  )
}
