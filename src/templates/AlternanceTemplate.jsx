/* ─── AlternanceTemplate ───────────────────────────────────────────────────────
   Modèle dédié aux étudiants en recherche d'alternance.
   Met en avant : objectif professionnel, formation en cours, compétences, stages.
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
─────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'
import { INK, BulletList, joinMeta, dateRange, getExtracurricular, getCustomSections } from './shared'

/* Tout le texte du corps est noir ; seuls les textes posés sur le bandeau
   coloré de l'en-tête restent blancs. */
const GRAY_TEXT  = INK
const GRAY_LIGHT = INK

const DEFAULT_QUALITIES = ['Autonomie', 'Rigueur', "Esprit d'équipe", 'Curiosité', 'Adaptabilité']

export default function AlternanceTemplate({ cvData, accentColor, fontScale = 1, bulletStyle = 'disc', photoEnabled, sectionOrder = [] }) {
  const { base, dark, mid, light, pale } = derivePalette(accentColor || '#1B3A6B')
  const fs = n => n * fontScale

  const p  = cvData.personal   || {}
  const xp = cvData.experience || []
  const ed = cvData.education  || []
  const sk = cvData.skills     || []
  const pr = cvData.projects   || []
  const ce = cvData.certifications || []
  const la = cvData.languages  || []
  const ex = getExtracurricular(cvData)
  const customSections = getCustomSections(cvData)
  const qualities = cvData.qualities?.length > 0 ? cvData.qualities : DEFAULT_QUALITIES

  const fullName  = [p.firstName, p.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const title     = p.title || "En recherche d'alternance"
  const showPhoto = photoEnabled && p.photo

  const hasEducation  = ed.some(e => e.degree || e.school)
  const hasExperience = xp.some(e => e.position || e.company)
  const hasProjects   = pr.some(p => p.name)

  const BODY_KEYS = ['summary', 'education', 'experience', 'projects', 'extracurricular', 'custom']
  const orderedBodyKeys = sectionOrder.length > 0
    ? sectionOrder.filter(k => BODY_KEYS.includes(k))
    : BODY_KEYS

  /* Bloc « une expérience » réutilisé par expériences, extrascolaire et
     rubriques personnalisées : même repère visuel pour le lecteur. */
  const TimelineEntry = ({ title: t, subtitle, meta, dates, description, link }) => (
    <div style={{ marginBottom: '16px', paddingLeft: '14px', borderLeft: `2px solid ${light}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
        <p style={{ margin: 0, fontSize: fs(12) + 'px', fontWeight: 700, color: INK }}>{t}</p>
        {dates && (
          <span style={{ fontSize: fs(10) + 'px', color: INK, fontWeight: 600, flexShrink: 0, background: light, padding: '1px 7px', borderRadius: '10px' }}>
            {dates}
          </span>
        )}
      </div>
      {(subtitle || meta) && (
        <p style={{ margin: '3px 0 0', fontSize: fs(10.5) + 'px', color: INK, fontWeight: 600 }}>
          {joinMeta([subtitle, meta])}
        </p>
      )}
      <BulletList text={description} bullet={bulletStyle} size={fs(10.5)} style={{ marginTop: '6px' }} />
      {link && <p style={{ margin: '4px 0 0', fontSize: fs(9.5) + 'px', color: INK }}>{link}</p>}
    </div>
  )

  const renderBodySection = key => {
    switch (key) {
      case 'summary': return cvData.summary ? (
        <div key="summary" style={{ background: light, borderLeft: `4px solid ${mid}`, padding: '14px 24px', marginBottom: '20px' }}>
          <p style={{ margin: 0, fontSize: fs(9) + 'px', fontWeight: 700, color: INK, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '5px' }}>
            Projet professionnel
          </p>
          <p style={{ margin: 0, fontSize: fs(11.5) + 'px', color: GRAY_TEXT, lineHeight: 1.6 }}>
            {cvData.summary}
          </p>
        </div>
      ) : null

      case 'education': return hasEducation ? (
        <MainSection key="education" title="Formation" base={base} mid={mid} fs={fs}>
          {ed.filter(e => e.degree || e.school).map((e, i) => (
            <TimelineEntry
              key={i}
              title={e.degree}
              subtitle={e.school}
              meta={e.location}
              dates={dateRange(e.startDate, e.endDate)}
              description={e.description}
            />
          ))}
        </MainSection>
      ) : null

      case 'experience': return hasExperience ? (
        <MainSection key="experience" title="Expériences & Stages" base={base} mid={mid} fs={fs}>
          {xp.filter(e => e.position || e.company).map((e, i) => (
            <TimelineEntry
              key={i}
              title={e.position}
              subtitle={e.company}
              meta={e.location}
              dates={dateRange(e.startDate, e.endDate, e.current)}
              description={e.description}
            />
          ))}
        </MainSection>
      ) : null

      case 'projects': return hasProjects ? (
        <MainSection key="projects" title="Projets & Réalisations" base={base} mid={mid} fs={fs}>
          {pr.filter(p => p.name).map((p, i) => (
            <div key={i} style={{ marginBottom: '12px', padding: '10px 12px', background: pale, borderRadius: '8px', border: `1px solid ${light}` }}>
              <p style={{ margin: 0, fontSize: fs(11.5) + 'px', fontWeight: 700, color: INK }}>{p.name}</p>
              {(p.role || p.location) && (
                <p style={{ margin: '2px 0 0', fontSize: fs(10) + 'px', color: INK, fontWeight: 600 }}>
                  {joinMeta([p.role, p.location])}
                </p>
              )}
              <BulletList text={p.description} bullet={bulletStyle} size={fs(10.5)} style={{ marginTop: '4px' }} />
              {p.link && <p style={{ margin: '4px 0 0', fontSize: fs(9.5) + 'px', color: INK }}>{p.link}</p>}
            </div>
          ))}
        </MainSection>
      ) : null

      case 'extracurricular': return ex.length > 0 ? (
        <MainSection key="extracurricular" title="Extrascolaire & associatif" base={base} mid={mid} fs={fs}>
          {ex.map((e, i) => (
            <TimelineEntry
              key={i}
              title={e.role}
              subtitle={e.organization}
              meta={e.location}
              dates={dateRange(e.startDate, e.endDate, e.current)}
              description={e.description}
            />
          ))}
        </MainSection>
      ) : null

      case 'custom': return customSections.length > 0 ? (
        <div key="custom">
          {customSections.map(sec => (
            <MainSection key={sec.id} title={sec.title || 'Informations complémentaires'} base={base} mid={mid} fs={fs}>
              {sec.items.map(item => (
                <TimelineEntry
                  key={item.id}
                  title={item.title}
                  subtitle={item.subtitle}
                  meta={item.location}
                  dates={dateRange(item.startDate, item.endDate, item.current)}
                  description={item.description}
                  link={item.link}
                />
              ))}
            </MainSection>
          ))}
        </div>
      ) : null

      default: return null
    }
  }

  return (
    /* minHeight 1123 px + colonne flex : c'était le seul modèle qui ne
       remplissait pas une page A4 complète, son corps s'arrêtait à 600 px. */
    <div style={{ width: '794px', minHeight: '1123px', display: 'flex', flexDirection: 'column', boxSizing: 'border-box', fontFamily: "'Inter', 'Arial', sans-serif", background: '#fff', color: INK }}>

      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <div style={{ background: `linear-gradient(135deg, ${dark} 0%, ${base} 60%, ${mid} 100%)`, padding: '28px 32px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
            {showPhoto && (
              <div style={{ width: '68px', height: '68px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '2px solid rgba(255,255,255,0.4)' }}>
                <img src={p.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            )}
            <div>
              <h1 style={{ margin: 0, fontSize: fs(26) + 'px', fontWeight: 800, color: '#fff', letterSpacing: '-0.5px', lineHeight: 1.15 }}>
                {fullName}
              </h1>
              <p style={{ margin: '6px 0 0', fontSize: fs(13) + 'px', fontWeight: 600, color: 'rgba(255,255,255,0.85)', letterSpacing: '0.3px' }}>
                {title}
              </p>
            </div>
          </div>
          <div style={{ flexShrink: 0, background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '10px', padding: '8px 14px', textAlign: 'center' }}>
            <p style={{ margin: 0, fontSize: fs(9) + 'px', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '1px' }}>Contrat recherché</p>
            <p style={{ margin: '3px 0 0', fontSize: fs(13) + 'px', fontWeight: 800, color: '#fff' }}>Alternance</p>
          </div>
        </div>

        <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {p.email    && <ContactChip icon="✉"  value={p.email}    fs={fs} strong />}
          {p.phone    && <ContactChip icon="☎"  value={p.phone}    fs={fs} strong />}
          {p.city     && <ContactChip icon="⊙"  value={p.city}     fs={fs} />}
          {p.linkedin && <ContactChip icon="in" value={p.linkedin} fs={fs} />}
        </div>
      </div>

      {/* ── CORPS ─────────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', flex: 1 }}>

        {/* ── Colonne gauche (sidebar) ─────────────────────── */}
        <div style={{ width: '230px', flexShrink: 0, background: pale, borderRight: `1px solid ${light}`, padding: '22px 18px', boxSizing: 'border-box' }}>

          {sk.length > 0 && (
            <SideSection title="Compétences" base={base} mid={mid} fs={fs}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginTop: '10px' }}>
                {sk.map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: mid, flexShrink: 0 }} />
                    <span style={{ fontSize: fs(11) + 'px', color: GRAY_TEXT }}>{s}</span>
                  </div>
                ))}
              </div>
            </SideSection>
          )}

          {la.filter(l => l.language).length > 0 && (
            <SideSection title="Langues" base={base} mid={mid} fs={fs}>
              <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {la.filter(l => l.language).map((l, i) => (
                  <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                      <span style={{ fontSize: fs(11) + 'px', fontWeight: 600, color: GRAY_TEXT }}>{l.language}</span>
                      <span style={{ fontSize: fs(10) + 'px', color: GRAY_LIGHT }}>{l.level}</span>
                    </div>
                    <div style={{ height: '3px', background: light, borderRadius: '2px' }}>
                      <div style={{ height: '100%', borderRadius: '2px', background: mid, width: langWidth(l.level) }} />
                    </div>
                  </div>
                ))}
              </div>
            </SideSection>
          )}

          {ce.filter(c => c.name).length > 0 && (
            <SideSection title="Certifications" base={base} mid={mid} fs={fs}>
              <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {ce.filter(c => c.name).map((c, i) => (
                  <div key={i} style={{ padding: '7px 9px', background: light, borderRadius: '6px' }}>
                    <p style={{ margin: 0, fontSize: fs(10.5) + 'px', fontWeight: 700, color: INK }}>{c.name}</p>
                    {c.organization && <p style={{ margin: '2px 0 0', fontSize: fs(9.5) + 'px', color: GRAY_LIGHT }}>{c.organization}{c.date ? ` · ${c.date}` : ''}</p>}
                  </div>
                ))}
              </div>
            </SideSection>
          )}

          <SideSection title="Qualités" base={base} mid={mid} fs={fs}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '10px' }}>
              {qualities.map((q, i) => (
                <span key={i} style={{ fontSize: fs(9.5) + 'px', fontWeight: 600, color: INK, background: light, padding: '3px 8px', borderRadius: '20px', border: `1px solid ${mid}30` }}>
                  {q}
                </span>
              ))}
            </div>
          </SideSection>
        </div>

        {/* ── Colonne droite (body) ──────────────────────────── */}
        <div style={{ flex: 1, minWidth: 0, padding: '22px 24px 22px 22px', boxSizing: 'border-box' }}>
          {orderedBodyKeys.map(key => renderBodySection(key))}
        </div>
      </div>
    </div>
  )
}

/* ── Sous-composants ─────────────────────────────────────────────────────── */
/* strong = email et téléphone : chip plus contrastée et texte plus gros,
   pour qu'on puisse rappeler le candidat sans chercher. */
function ContactChip({ icon, value, fs, strong }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '5px', borderRadius: '6px',
      background: strong ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.15)',
      padding: strong ? '5px 11px' : '4px 9px',
    }}>
      <span style={{ fontSize: fs(9) + 'px', color: 'rgba(255,255,255,0.85)', fontWeight: 700 }}>{icon}</span>
      <span style={{ fontSize: fs(strong ? 11.5 : 10) + 'px', color: '#fff', fontWeight: strong ? 700 : 400 }}>{value}</span>
    </div>
  )
}

function SideSection({ title, base, mid, children, fs }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
        <div style={{ width: '3px', height: '14px', background: mid, borderRadius: '2px', flexShrink: 0 }} />
        <p style={{ margin: 0, fontSize: fs(10) + 'px', fontWeight: 800, color: INK, textTransform: 'uppercase', letterSpacing: '0.8px' }}>{title}</p>
      </div>
      {children}
    </div>
  )
}

function MainSection({ title, base, mid, children, fs }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <p style={{ margin: 0, fontSize: fs(11) + 'px', fontWeight: 800, color: INK, textTransform: 'uppercase', letterSpacing: '0.8px' }}>{title}</p>
        <div style={{ flex: 1, height: '1.5px', background: mid, opacity: 0.25 }} />
      </div>
      {children}
    </div>
  )
}

function langWidth(level) {
  const map = { 'Natif': '100%', 'Courant': '85%', 'Avancé': '75%', 'Intermédiaire': '55%', 'Débutant': '30%', 'Notions': '20%' }
  return map[level] || '50%'
}
