/* ─── Template "CV STMG" ──────────────────────────────────────────────────────
   Cible : élèves/étudiants en filière STMG (gestion, commerce, communication).
   Design : moderne, sérieux, business. Bandeau dégradé, deux colonnes.
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
─────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'
import { INK, BulletList, joinMeta, dateRange, getExtracurricular, getCustomSections } from './shared'

export default function STMGTemplate({ cvData, accentColor, fontScale = 1, bulletStyle = 'disc', photoEnabled, sectionOrder = [] }) {
  const { personal, summary } = cvData
  const experience     = cvData.experience     || []
  const education      = cvData.education      || []
  const skills         = cvData.skills         || []
  const languages      = cvData.languages      || []
  const certifications = cvData.certifications || []
  const projects       = cvData.projects       || []
  const extracurricular = getExtracurricular(cvData)
  const customSections  = getCustomSections(cvData)

  const { base, dark, mid, light } = derivePalette(accentColor || '#1B3A6B')
  const fs = n => n * fontScale

  const fullName  = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const showPhoto = photoEnabled && personal.photo

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(p => p.name)
  const hasLanguages  = languages.some(l => l.language)
  const hasCerts      = certifications.some(c => c.name)

  /* strong : email et téléphone, affichés plus gros dans le bandeau. */
  const contactParts = [
    personal.email    && { icon: '✉',  text: personal.email, strong: true },
    personal.phone    && { icon: '☎',  text: personal.phone, strong: true },
    personal.city     && { icon: '⊙',  text: personal.city },
    personal.linkedin && { icon: 'in', text: personal.linkedin },
  ].filter(Boolean)

  const BODY_KEYS = ['summary', 'education', 'experience', 'projects', 'extracurricular', 'custom']
  const orderedBodyKeys = sectionOrder.length > 0
    ? sectionOrder.filter(k => BODY_KEYS.includes(k))
    : BODY_KEYS

  const Entry = ({ title: t, subtitle, meta, dates, description, link, divider = true }) => (
    <div style={divider
      ? { marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #e5e7eb' }
      : { marginBottom: '10px' }}>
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
          <div style={{ fontSize: fs(10) + 'px', color: INK, whiteSpace: 'nowrap', marginLeft: '10px', marginTop: '2px' }}>{dates}</div>
        )}
      </div>
      <BulletList text={description} bullet={bulletStyle} size={fs(11)} lineHeight={1.65} style={{ marginTop: '5px' }} />
      {link && <div style={{ fontSize: fs(10) + 'px', color: INK, marginTop: '2px' }}>{link}</div>}
    </div>
  )

  const renderBodySection = key => {
    switch (key) {
      case 'summary': return summary ? (
        <STMGSection key="summary" title="Profil" base={base} light={light} fs={fs}>
          <p style={{ fontSize: fs(12) + 'px', color: INK, lineHeight: '1.75', margin: 0 }}>{summary}</p>
        </STMGSection>
      ) : null

      case 'education': return hasEducation ? (
        <STMGSection key="education" title="Formation" base={base} light={light} fs={fs}>
          {education.filter(e => e.degree || e.school).map(e => (
            <Entry
              key={e.id}
              title={e.degree}
              subtitle={e.school}
              meta={e.location}
              dates={dateRange(e.startDate, e.endDate)}
              description={e.description}
              divider={false}
            />
          ))}
        </STMGSection>
      ) : null

      case 'experience': return hasExperience ? (
        <STMGSection key="experience" title="Expériences" base={base} light={light} fs={fs}>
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
        </STMGSection>
      ) : null

      case 'projects': return hasProjects ? (
        <STMGSection key="projects" title="Projets & Activités" base={base} light={light} fs={fs}>
          {projects.filter(p => p.name).map(p => (
            <Entry
              key={p.id}
              title={p.name}
              subtitle={p.role}
              meta={p.location}
              description={p.description}
              link={p.link}
              divider={false}
            />
          ))}
        </STMGSection>
      ) : null

      case 'extracurricular': return extracurricular.length > 0 ? (
        <STMGSection key="extracurricular" title="Extrascolaire & associatif" base={base} light={light} fs={fs}>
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
        </STMGSection>
      ) : null

      case 'custom': return customSections.length > 0 ? (
        <div key="custom">
          {customSections.map(sec => (
            <STMGSection key={sec.id} title={sec.title || 'Informations complémentaires'} base={base} light={light} fs={fs}>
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
            </STMGSection>
          ))}
        </div>
      ) : null

      default: return null
    }
  }

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', background: '#fff', boxSizing: 'border-box' }}>

      {/* ── Bandeau en-tête dégradé ──────────────────────────── */}
      <header style={{ background: `linear-gradient(135deg, ${dark} 0%, ${base} 60%, ${mid} 100%)`, padding: '34px 48px 26px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            {showPhoto && (
              <div style={{ width: '62px', height: '62px', borderRadius: '12px', overflow: 'hidden', flexShrink: 0, border: '2px solid rgba(255,255,255,0.35)' }}>
                <img src={personal.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            )}
            <div>
              <div style={{ fontSize: fs(26) + 'px', fontWeight: '800', color: '#fff', lineHeight: '1.15', letterSpacing: '-0.3px' }}>{fullName}</div>
              {personal.title && (
                <div style={{ fontSize: fs(11) + 'px', color: 'rgba(255,255,255,0.8)', marginTop: '4px', fontWeight: '500' }}>{personal.title}</div>
              )}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-end' }}>
            {contactParts.map((c, i) => (
              <span key={i} style={{
                fontSize: fs(c.strong ? 11.5 : 10) + 'px',
                fontWeight: c.strong ? 700 : 400,
                color: c.strong ? '#fff' : 'rgba(255,255,255,0.85)',
                display: 'flex', alignItems: 'center', gap: '4px',
              }}>
                <span style={{ opacity: 0.7 }}>{c.icon}</span> {c.text}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Deux lignes d'accent */}
      <div style={{ height: '4px', background: mid }} />
      <div style={{ height: '2px', background: light }} />

      {/* ── Corps deux colonnes ──────────────────────────────── */}
      <div style={{ display: 'flex', padding: '26px 48px 40px', gap: '36px' }}>

        {/* Colonne principale (body) */}
        <div style={{ flex: 2, minWidth: 0 }}>
          {orderedBodyKeys.map(key => renderBodySection(key))}
        </div>

        {/* Colonne latérale (fixed) */}
        <div style={{ flex: 1, minWidth: 0 }}>

          {skills.length > 0 && (
            <STMGSection title="Compétences" base={base} light={light} fs={fs}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {skills.map(s => (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: base, flexShrink: 0 }} />
                    <span style={{ fontSize: fs(11) + 'px', color: INK }}>{s}</span>
                  </div>
                ))}
              </div>
            </STMGSection>
          )}

          {hasLanguages && (
            <STMGSection title="Langues" base={base} light={light} fs={fs}>
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: fs(11) + 'px', fontWeight: '600', color: INK }}>{l.language}</span>
                  <span style={{ fontSize: fs(9) + 'px', background: light, color: INK, padding: '2px 7px', borderRadius: '100px', fontWeight: '600' }}>{l.level}</span>
                </div>
              ))}
            </STMGSection>
          )}

          {hasCerts && (
            <STMGSection title="Certifications" base={base} light={light} fs={fs}>
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '7px' }}>
                  <div style={{ fontSize: fs(11) + 'px', fontWeight: '600', color: INK }}>{c.name}</div>
                  {c.organization && <div style={{ fontSize: fs(9) + 'px', color: INK }}>{c.organization}</div>}
                  {c.date && <div style={{ fontSize: fs(9) + 'px', color: INK }}>{c.date}</div>}
                </div>
              ))}
            </STMGSection>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Section ─────────────────────────────────────────────────────────────── */
function STMGSection({ title, children, base, light, fs }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ fontSize: fs(10) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.2px', color: INK, marginBottom: '10px', paddingBottom: '5px', borderBottom: `2px solid ${light}` }}>
        {title}
      </div>
      {children}
    </div>
  )
}
