/* ─── Minimaliste template ───────────────────────────────────────────────────
   Single-column, clean typographic layout with thin dividers.
   Accent colour used for the main header divider + section labels.
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
──────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'
import { INK, BulletList, joinMeta, dateRange, getExtracurricular, getCustomSections } from './shared'

export default function MinimalisteTemplate({ cvData, accentColor, fontScale = 1, bulletStyle = 'disc', photoEnabled, sectionOrder = [] }) {
  const { personal, summary } = cvData
  const experience     = cvData.experience     || []
  const education      = cvData.education      || []
  const skills         = cvData.skills         || []
  const projects       = cvData.projects       || []
  const certifications = cvData.certifications || []
  const languages      = cvData.languages      || []
  const extracurricular = getExtracurricular(cvData)
  const customSections  = getCustomSections(cvData)

  const { base, light } = derivePalette(accentColor || '#26292E')
  const fs = n => n * fontScale

  const fullName  = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const showPhoto = photoEnabled && personal.photo

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(e => e.name)
  const hasCerts      = certifications.some(e => e.name)
  const hasLanguages  = languages.some(e => e.language)

  // 'languages' key renders the combined languages+certifications section
  const BODY_KEYS = ['summary', 'experience', 'education', 'skills', 'projects', 'extracurricular', 'certifications', 'languages', 'custom']
  const orderedBodyKeys = sectionOrder.length > 0
    ? sectionOrder.filter(k => BODY_KEYS.includes(k))
    : BODY_KEYS

  const Entry = ({ title: t, subtitle, meta, dates, description, link }) => (
    <div style={{ marginBottom: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
        <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: INK }}>{t}</div>
        {dates && (
          <div style={{ fontSize: fs(10) + 'px', color: INK, whiteSpace: 'nowrap', marginLeft: '8px' }}>{dates}</div>
        )}
      </div>
      {(subtitle || meta) && (
        <div style={{ fontSize: fs(11) + 'px', color: INK, fontWeight: '600', marginTop: '1px' }}>
          {joinMeta([subtitle, meta])}
        </div>
      )}
      <BulletList text={description} bullet={bulletStyle} size={fs(11)} lineHeight={1.65} style={{ marginTop: '5px' }} />
      {link && <div style={{ fontSize: fs(10) + 'px', color: INK, marginTop: '2px' }}>{link}</div>}
    </div>
  )

  const renderBodySection = key => {
    switch (key) {
      case 'summary': return summary ? (
        <MinSection key="summary" title="Résumé" base={base} light={light} fs={fs}>
          <p style={{ fontSize: fs(12) + 'px', lineHeight: '1.75', color: INK }}>{summary}</p>
        </MinSection>
      ) : null

      case 'experience': return hasExperience ? (
        <MinSection key="experience" title="Expérience professionnelle" base={base} light={light} fs={fs}>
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
        </MinSection>
      ) : null

      case 'education': return hasEducation ? (
        <MinSection key="education" title="Formation" base={base} light={light} fs={fs}>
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
        </MinSection>
      ) : null

      case 'skills': return skills.length > 0 ? (
        <MinSection key="skills" title="Compétences" base={base} light={light} fs={fs}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {skills.map(s => (
              <span key={s} style={{ fontSize: fs(11) + 'px', padding: '3px 10px', border: `1px solid ${light}`, background: light + '80', borderRadius: '100px', color: INK }}>
                {s}
              </span>
            ))}
          </div>
        </MinSection>
      ) : null

      case 'projects': return hasProjects ? (
        <MinSection key="projects" title="Projets" base={base} light={light} fs={fs}>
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
        </MinSection>
      ) : null

      case 'extracurricular': return extracurricular.length > 0 ? (
        <MinSection key="extracurricular" title="Extrascolaire & associatif" base={base} light={light} fs={fs}>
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
        </MinSection>
      ) : null

      case 'custom': return customSections.length > 0 ? (
        <div key="custom">
          {customSections.map(sec => (
            <MinSection key={sec.id} title={sec.title || 'Informations complémentaires'} base={base} light={light} fs={fs}>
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
            </MinSection>
          ))}
        </div>
      ) : null

      case 'certifications': return hasCerts && !hasLanguages ? (
        <MinSection key="certifications" title="Certifications" base={base} light={light} fs={fs}>
          {certifications.filter(c => c.name).map(c => (
            <div key={c.id} style={{ marginBottom: '6px' }}>
              <span style={{ fontSize: fs(12) + 'px', color: INK, fontWeight: '500' }}>{c.name}</span>
              {(c.organization || c.date) && (
                <span style={{ fontSize: fs(10) + 'px', color: INK, marginLeft: '6px' }}>
                  {c.organization}{c.organization && c.date ? ', ' : ''}{c.date}
                </span>
              )}
            </div>
          ))}
        </MinSection>
      ) : null

      case 'languages': return (hasLanguages || hasCerts) ? (
        <MinSection
          key="languages"
          title={hasLanguages && hasCerts ? 'Langues & Certifications' : hasLanguages ? 'Langues' : 'Certifications'}
          base={base} light={light} fs={fs}
        >
          <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
            {hasLanguages && (
              <div style={{ minWidth: '160px' }}>
                {hasCerts && <div style={{ fontSize: fs(9) + 'px', fontWeight: '700', letterSpacing: '1.2px', textTransform: 'uppercase', color: INK, marginBottom: '8px' }}>Langues</div>}
                {languages.filter(l => l.language).map(l => (
                  <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                    <span style={{ fontSize: fs(12) + 'px', color: INK, fontWeight: '500' }}>{l.language}</span>
                    <span style={{ fontSize: fs(10) + 'px', color: INK }}>— {l.level}</span>
                  </div>
                ))}
              </div>
            )}
            {hasCerts && (
              <div style={{ flex: 1 }}>
                {hasLanguages && <div style={{ fontSize: fs(9) + 'px', fontWeight: '700', letterSpacing: '1.2px', textTransform: 'uppercase', color: INK, marginBottom: '8px' }}>Certifications</div>}
                {certifications.filter(c => c.name).map(c => (
                  <div key={c.id} style={{ marginBottom: '6px' }}>
                    <span style={{ fontSize: fs(12) + 'px', color: INK, fontWeight: '500' }}>{c.name}</span>
                    {(c.organization || c.date) && (
                      <span style={{ fontSize: fs(10) + 'px', color: INK, marginLeft: '6px' }}>
                        {c.organization}{c.organization && c.date ? ', ' : ''}{c.date}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </MinSection>
      ) : null

      default: return null
    }
  }

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', background: '#fff', padding: '52px 56px', boxSizing: 'border-box', color: INK }}>

      {/* ── Header ───────────────────────────────────────────────── */}
      <header style={{ marginBottom: '28px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '20px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: fs(34) + 'px', fontWeight: '800', letterSpacing: '-1px', color: INK, lineHeight: '1.1' }}>
            {fullName}
          </div>
          {personal.title && (
            <div style={{ fontSize: fs(14) + 'px', color: INK, fontWeight: '500', marginTop: '6px' }}>
              {personal.title}
            </div>
          )}
          {/* Email et téléphone en premier, en gras et plus gros : sur un
              modèle sans encadré contact, ce sont eux qui doivent accrocher. */}
          <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '0 14px' }}>
            {personal.email && (
              <span style={{ fontSize: fs(12.5) + 'px', color: INK, fontWeight: 700 }}>{personal.email}</span>
            )}
            {personal.phone && (
              <span style={{ fontSize: fs(12.5) + 'px', color: INK, fontWeight: 700 }}>{personal.phone}</span>
            )}
            {[personal.city, personal.linkedin].filter(Boolean).map((part, i) => (
              <span key={i} style={{ fontSize: fs(11) + 'px', color: INK }}>{part}</span>
            ))}
          </div>
        </div>
        {showPhoto && (
          <div style={{ width: '76px', height: '76px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: `2px solid ${base}30` }}>
            <img src={personal.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        )}
      </header>

      {/* ── Accent divider ────────────────────────────────────────── */}
      <div style={{ height: '3px', background: base, marginBottom: '28px', borderRadius: '2px' }} />

      {orderedBodyKeys.map(key => renderBodySection(key))}
    </div>
  )
}

/* ── Sub-component ─────────────────────────────────────────────────────────── */
function MinSection({ title, children, base, light, fs }) {
  return (
    <div style={{ marginBottom: '22px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
        <div style={{ fontSize: fs(9) + 'px', fontWeight: '700', letterSpacing: '1.8px', textTransform: 'uppercase', color: INK, whiteSpace: 'nowrap' }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '1px', background: light }} />
      </div>
      {children}
    </div>
  )
}
