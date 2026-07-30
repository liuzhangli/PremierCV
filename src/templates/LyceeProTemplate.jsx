/* ─── Template "CV Lycée Pro" ─────────────────────────────────────────────────
   Cible : élèves en lycée professionnel cherchant un stage ou une alternance.
   Design : clair, simple, rassurant. Bandeau coloré, colonne unique.
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
─────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'
import { INK, BulletList, joinMeta, dateRange, getExtracurricular, getCustomSections } from './shared'

export default function LyceeProTemplate({ cvData, accentColor, fontScale = 1, bulletStyle = 'disc', photoEnabled, sectionOrder = [] }) {
  const { personal, summary } = cvData
  const experience     = cvData.experience     || []
  const education      = cvData.education      || []
  const skills         = cvData.skills         || []
  const languages      = cvData.languages      || []
  const certifications = cvData.certifications || []
  const projects       = cvData.projects       || []
  const extracurricular = getExtracurricular(cvData)
  const customSections  = getCustomSections(cvData)

  const { base, dark, light, pale } = derivePalette(accentColor || '#1D4ED8')
  const fs = n => n * fontScale

  const fullName  = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const showPhoto = photoEnabled && personal.photo

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasLanguages  = languages.some(l => l.language)
  const hasCerts      = certifications.some(c => c.name)
  const hasProjects   = projects.some(p => p.name)

  const BODY_KEYS = ['summary', 'education', 'experience', 'skills', 'languages', 'certifications', 'projects', 'extracurricular', 'custom']
  const orderedBodyKeys = sectionOrder.length > 0
    ? sectionOrder.filter(k => BODY_KEYS.includes(k))
    : BODY_KEYS

  const Entry = ({ title: t, subtitle, meta, dates, description, link }) => (
    <div style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #e5e7eb' }}>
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
          <div style={{ fontSize: fs(10) + 'px', color: INK, whiteSpace: 'nowrap', marginLeft: '10px' }}>{dates}</div>
        )}
      </div>
      <BulletList text={description} bullet={bulletStyle} size={fs(11)} lineHeight={1.65} style={{ marginTop: '5px' }} />
      {link && <div style={{ fontSize: fs(10) + 'px', color: INK, marginTop: '2px' }}>{link}</div>}
    </div>
  )

  const renderBodySection = key => {
    switch (key) {
      case 'summary': return summary ? (
        <LPSection key="summary" title="Objectif professionnel" base={base} fs={fs}>
          <div style={{ background: pale, borderLeft: `3px solid ${base}`, padding: '10px 14px', borderRadius: '0 6px 6px 0' }}>
            <p style={{ fontSize: fs(12) + 'px', color: INK, lineHeight: '1.8', margin: 0, fontStyle: 'italic' }}>{summary}</p>
          </div>
        </LPSection>
      ) : null

      case 'education': return hasEducation ? (
        <LPSection key="education" title="Formation" base={base} fs={fs}>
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
        </LPSection>
      ) : null

      case 'experience': return hasExperience ? (
        <LPSection key="experience" title="Stages & Expériences" base={base} fs={fs}>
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
        </LPSection>
      ) : null

      case 'extracurricular': return extracurricular.length > 0 ? (
        <LPSection key="extracurricular" title="Extrascolaire & associatif" base={base} fs={fs}>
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
        </LPSection>
      ) : null

      case 'custom': return customSections.length > 0 ? (
        <div key="custom">
          {customSections.map(sec => (
            <LPSection key={sec.id} title={sec.title || 'Informations complémentaires'} base={base} fs={fs}>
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
            </LPSection>
          ))}
        </div>
      ) : null

      case 'skills': return skills.length > 0 ? (
        <LPSection key="skills" title="Compétences" base={base} fs={fs}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
            {skills.map(s => (
              <span key={s} style={{ fontSize: fs(11) + 'px', padding: '3px 10px', background: light, color: INK, borderRadius: '100px', fontWeight: '500' }}>
                {s}
              </span>
            ))}
          </div>
        </LPSection>
      ) : null

      case 'languages': return hasLanguages ? (
        <LPSection key="languages" title="Langues" base={base} fs={fs}>
          {languages.filter(l => l.language).map(l => (
            <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span style={{ fontSize: fs(12) + 'px', fontWeight: '600', color: INK }}>{l.language}</span>
              <span style={{ fontSize: fs(10) + 'px', color: INK }}>{l.level}</span>
            </div>
          ))}
        </LPSection>
      ) : null

      case 'certifications': return hasCerts ? (
        <LPSection key="certifications" title="Certifications & Diplômes" base={base} fs={fs}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {certifications.filter(c => c.name).map(c => (
              <div key={c.id} style={{ background: pale, border: `1px solid ${light}`, borderRadius: '8px', padding: '6px 12px' }}>
                <div style={{ fontSize: fs(11) + 'px', fontWeight: '600', color: INK }}>{c.name}</div>
                {(c.organization || c.date) && (
                  <div style={{ fontSize: fs(9) + 'px', color: INK, marginTop: '1px' }}>
                    {c.organization}{c.organization && c.date ? ' · ' : ''}{c.date}
                  </div>
                )}
              </div>
            ))}
          </div>
        </LPSection>
      ) : null

      case 'projects': return hasProjects ? (
        <LPSection key="projects" title="Centres d'intérêt" base={base} fs={fs}>
          {projects.filter(p => p.name).map(p => (
            <div key={p.id} style={{ marginBottom: '6px', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
              <span style={{ color: INK, fontSize: fs(10) + 'px', marginTop: '3px', flexShrink: 0 }}>▸</span>
              <div>
                <span style={{ fontSize: fs(12) + 'px', fontWeight: '600', color: INK }}>{p.name}</span>
                {(p.role || p.location) && (
                  <span style={{ fontSize: fs(11) + 'px', color: INK, marginLeft: '4px' }}>
                    ({joinMeta([p.role, p.location])})
                  </span>
                )}
                <BulletList text={p.description} bullet={bulletStyle} size={fs(11)} style={{ marginTop: '3px' }} />
              </div>
            </div>
          ))}
        </LPSection>
      ) : null

      default: return null
    }
  }

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', background: '#fff', boxSizing: 'border-box' }}>

      {/* ── En-tête ────────────────────────────────────────────── */}
      <header style={{ background: base, padding: '30px 48px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {showPhoto && (
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '2px solid rgba(255,255,255,0.4)' }}>
              <img src={personal.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          )}
          <div>
            <div style={{ fontSize: fs(24) + 'px', fontWeight: '800', color: '#fff', lineHeight: '1.2' }}>{fullName}</div>
            {personal.title && <div style={{ fontSize: fs(11) + 'px', color: 'rgba(255,255,255,0.85)', marginTop: '4px', fontWeight: '500' }}>{personal.title}</div>}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 22px', marginTop: '14px' }}>
          {personal.email    && <LPContactItem icon="✉"  text={personal.email}    fs={fs} strong />}
          {personal.phone    && <LPContactItem icon="☎"  text={personal.phone}    fs={fs} strong />}
          {personal.city     && <LPContactItem icon="⊙"  text={personal.city}     fs={fs} />}
          {personal.linkedin && <LPContactItem icon="in" text={personal.linkedin} fs={fs} />}
        </div>
      </header>

      {/* ── Corps ──────────────────────────────────────────────── */}
      <div style={{ padding: '28px 48px 40px' }}>
        {orderedBodyKeys.map(key => renderBodySection(key))}
      </div>
    </div>
  )
}

/* ── Sous-composants ─────────────────────────────────────────────────────── */
/* strong = email et telephone, plus gros et en blanc plein. */
function LPContactItem({ icon, text, fs, strong }) {
  return (
    <span style={{
      fontSize: fs(strong ? 11.5 : 10) + 'px',
      fontWeight: strong ? 700 : 400,
      color: strong ? '#fff' : 'rgba(255,255,255,0.9)',
      display: 'flex', alignItems: 'center', gap: '4px',
    }}>
      <span style={{ opacity: 0.75 }}>{icon}</span> {text}
    </span>
  )
}

function LPSection({ title, children, base, fs }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
        <div style={{ width: '3px', height: '16px', background: base, borderRadius: '2px', flexShrink: 0 }} />
        <div style={{ fontSize: fs(10) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: INK }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }} />
      </div>
      {children}
    </div>
  )
}
