/* ─── Template "CV Parcoursup" ───────────────────────────────────────────────
   Cible : lycéens en Terminale.
   Design : sérieux, académique. Bandeau en-tête coloré, une colonne.
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
─────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'
import { INK, BulletList, joinMeta, dateRange, getExtracurricular, getCustomSections } from './shared'

export default function ParcoursupTemplate({ cvData, accentColor, fontScale = 1, bulletStyle = 'disc', photoEnabled, sectionOrder = [] }) {
  const { personal, summary } = cvData
  const experience = cvData.experience || []
  const education  = cvData.education  || []
  const skills     = cvData.skills     || []
  const languages  = cvData.languages  || []
  const projects   = cvData.projects   || []
  const extracurricular = getExtracurricular(cvData)
  const customSections  = getCustomSections(cvData)

  const { base, mid, light } = derivePalette(accentColor || '#1B3A6B')
  const fs = n => n * fontScale

  const fullName   = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const showPhoto  = photoEnabled && personal.photo
  const mainSchool = education.find(e => e.school)?.school || personal.city || ''

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasLanguages  = languages.some(l => l.language)
  const hasSkills     = skills.length > 0
  const hasProjects   = projects.some(p => p.name)

  const BODY_KEYS = ['summary', 'education', 'experience', 'skills', 'languages', 'projects', 'extracurricular', 'custom']
  const orderedBodyKeys = sectionOrder.length > 0
    ? sectionOrder.filter(k => BODY_KEYS.includes(k))
    : BODY_KEYS

  const Entry = ({ title: t, subtitle, meta, dates, description, link }) => (
    <div style={{ marginBottom: '12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: INK }}>{t}</div>
          {(subtitle || meta) && (
            <div style={{ fontSize: fs(11) + 'px', color: INK, fontWeight: '600', marginTop: '1px' }}>
              {joinMeta([subtitle, meta])}
            </div>
          )}
        </div>
        {dates && (
          <div style={{ fontSize: fs(10) + 'px', color: INK, whiteSpace: 'nowrap', marginLeft: '12px', marginTop: '1px' }}>{dates}</div>
        )}
      </div>
      <BulletList text={description} bullet={bulletStyle} size={fs(11)} lineHeight={1.65} style={{ marginTop: '5px' }} />
      {link && <div style={{ fontSize: fs(10) + 'px', color: INK, marginTop: '2px' }}>{link}</div>}
    </div>
  )

  const renderBodySection = key => {
    switch (key) {
      case 'summary': return summary ? (
        <PCSection key="summary" title="Projet de formation" highlight base={base} mid={mid} light={light} fs={fs}>
          <p style={{ fontSize: fs(12) + 'px', lineHeight: '1.8', color: INK, fontStyle: 'italic' }}>
            {summary}
          </p>
        </PCSection>
      ) : null

      case 'education': return hasEducation ? (
        <PCSection key="education" title="Formation" base={base} mid={mid} light={light} fs={fs}>
          {education.filter(e => e.degree || e.school).map(e => (
            <Entry
              key={e.id}
              title={e.degree}
              subtitle={e.school}
              meta={e.location}
              dates={dateRange(e.startDate, e.endDate)}
              description={e.description}
            />
          ))}
        </PCSection>
      ) : null

      case 'experience': return hasExperience ? (
        <PCSection key="experience" title="Stages & Expériences" base={base} mid={mid} light={light} fs={fs}>
          {experience.filter(e => e.position || e.company).map(e => (
            <Entry
              key={e.id}
              title={e.position}
              subtitle={e.company}
              meta={e.location}
              dates={dateRange(e.startDate, e.endDate, e.current)}
              description={e.description}
            />
          ))}
        </PCSection>
      ) : null

      case 'projects': return hasProjects ? (
        <PCSection key="projects" title="Projets & Réalisations" base={base} mid={mid} light={light} fs={fs}>
          {projects.filter(p => p.name).map(p => (
            <Entry
              key={p.id}
              title={p.name}
              subtitle={p.role}
              meta={p.location}
              description={p.description}
              link={p.link}
            />
          ))}
        </PCSection>
      ) : null

      case 'extracurricular': return extracurricular.length > 0 ? (
        <PCSection key="extracurricular" title="Extrascolaire & associatif" base={base} mid={mid} light={light} fs={fs}>
          {extracurricular.map(e => (
            <Entry
              key={e.id}
              title={e.role}
              subtitle={e.organization}
              meta={e.location}
              dates={dateRange(e.startDate, e.endDate, e.current)}
              description={e.description}
            />
          ))}
        </PCSection>
      ) : null

      case 'custom': return customSections.length > 0 ? (
        <div key="custom">
          {customSections.map(sec => (
            <PCSection key={sec.id} title={sec.title || 'Informations complémentaires'} base={base} mid={mid} light={light} fs={fs}>
              {sec.items.map(item => (
                <Entry
                  key={item.id}
                  title={item.title}
                  subtitle={item.subtitle}
                  meta={item.location}
                  dates={dateRange(item.startDate, item.endDate, item.current)}
                  description={item.description}
                  link={item.link}
                />
              ))}
            </PCSection>
          ))}
        </div>
      ) : null

      case 'skills': return (hasSkills || hasLanguages) ? (
        <PCSection key="skills" title="Compétences & Langues" base={base} mid={mid} light={light} fs={fs}>
          <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
            {hasSkills && (
              <div>
                <div style={{ fontSize: fs(10) + 'px', fontWeight: '700', color: INK, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Compétences</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {skills.map(s => (
                    <span key={s} style={{ fontSize: fs(11) + 'px', padding: '3px 10px', background: light, color: INK, borderRadius: '100px', fontWeight: '500' }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {hasLanguages && (
              <div>
                <div style={{ fontSize: fs(10) + 'px', fontWeight: '700', color: INK, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Langues</div>
                {languages.filter(l => l.language).map(l => (
                  <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: fs(12) + 'px', fontWeight: '600', color: INK }}>{l.language}</span>
                    <span style={{ fontSize: fs(10) + 'px', color: INK }}>— {l.level}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </PCSection>
      ) : null

      case 'languages': return null // merged into 'skills' section above

      default: return null
    }
  }

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', background: '#fff', boxSizing: 'border-box' }}>

      {/* ── Bandeau en-tête ────────────────────────────────────────── */}
      <header style={{ background: base, padding: '32px 48px 28px', display: 'flex', alignItems: 'center', gap: '20px' }}>
        {showPhoto && (
          <div style={{ width: '66px', height: '66px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '2px solid rgba(255,255,255,0.4)' }}>
            <img src={personal.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        )}
        <div>
          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: fs(28) + 'px', fontWeight: '800', color: '#fff', letterSpacing: '-0.3px', lineHeight: '1.15' }}>
            {fullName}
          </div>
          {personal.title && (
            <div style={{ fontSize: fs(12) + 'px', color: 'rgba(255,255,255,0.85)', marginTop: '6px', fontWeight: '500' }}>
              {personal.title}
            </div>
          )}
          {mainSchool && (
            <div style={{ fontSize: fs(11) + 'px', color: 'rgba(255,255,255,0.65)', marginTop: '3px' }}>
              {mainSchool}
            </div>
          )}
        </div>
      </header>

      {/* ── Corps ────────────────────────────────────────────────── */}
      <div style={{ padding: '28px 48px 40px' }}>

        {/* Coordonnées — email et téléphone en gras et plus gros que le reste,
            pour qu'on puisse rappeler le candidat sans chercher. */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 18px', marginBottom: '22px' }}>
          {[personal.email, personal.phone].filter(Boolean).map((c, i) => (
            <span key={`s${i}`} style={{ fontSize: fs(12.5) + 'px', fontWeight: 700, color: INK, display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ color: INK }}>◆</span> {c}
            </span>
          ))}
          {[personal.city, personal.linkedin].filter(Boolean).map((c, i) => (
            <span key={`n${i}`} style={{ fontSize: fs(11) + 'px', color: INK, display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ color: INK }}>◆</span> {c}
            </span>
          ))}
        </div>

        {orderedBodyKeys.map(key => renderBodySection(key))}
      </div>
    </div>
  )
}

/* ── Section avec séparateur ───────────────────────────────────────────────── */
function PCSection({ title, children, highlight, base, mid, light, fs }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={{ width: '4px', height: '18px', background: highlight ? base : mid, borderRadius: '2px', flexShrink: 0 }} />
        <div style={{ fontSize: fs(10) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: INK }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '1px', background: highlight ? base : '#e5e7eb' }} />
      </div>
      {highlight ? (
        <div style={{ background: light, borderLeft: `3px solid ${base}`, padding: '12px 16px', borderRadius: '0 6px 6px 0' }}>
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  )
}
