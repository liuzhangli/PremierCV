/* ─── Template "CV BTS" ───────────────────────────────────────────────────────
   Cible : étudiants en BTS cherchant une alternance, un stage ou un premier poste.
   Design : pro et structuré. Sidebar foncée ~28%, colonne blanche ~72%.
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
─────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'
import { INK, BulletList, joinMeta, dateRange, getExtracurricular, getCustomSections } from './shared'

export default function BTSTemplate({ cvData, accentColor, fontScale = 1, bulletStyle = 'disc', photoEnabled, sectionOrder = [] }) {
  const { personal, summary } = cvData
  const experience     = cvData.experience     || []
  const education      = cvData.education      || []
  const skills         = cvData.skills         || []
  const languages      = cvData.languages      || []
  const certifications = cvData.certifications || []
  const projects       = cvData.projects       || []
  const extracurricular = getExtracurricular(cvData)
  const customSections  = getCustomSections(cvData)

  const { base, dark, bright, light } = derivePalette(accentColor || '#1B3A6B')
  const fs = n => n * fontScale

  const fullName  = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const showPhoto = photoEnabled && personal.photo

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(p => p.name)
  const hasLanguages  = languages.some(l => l.language)
  const hasCerts      = certifications.some(c => c.name)

  const techSkills = skills.slice(0, 7)
  const softSkills = skills.slice(7)

  const BODY_KEYS = ['summary', 'education', 'experience', 'projects', 'extracurricular', 'custom']
  const orderedBodyKeys = sectionOrder.length > 0
    ? sectionOrder.filter(k => BODY_KEYS.includes(k))
    : BODY_KEYS

  const Entry = ({ title: t, subtitle, meta, dates, description, link, divider = true }) => (
    <div style={divider
      ? { marginBottom: '14px', paddingBottom: '14px', borderBottom: '1px solid #e5e7eb' }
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
          <div style={{ fontSize: fs(10) + 'px', color: INK, whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>{dates}</div>
        )}
      </div>
      <BulletList text={description} bullet={bulletStyle} size={fs(11)} lineHeight={1.65} style={{ marginTop: '6px' }} />
      {link && <div style={{ fontSize: fs(10) + 'px', color: INK, marginTop: '2px' }}>{link}</div>}
    </div>
  )

  const renderBodySection = key => {
    switch (key) {
      case 'summary': return summary ? (
        <BTSMainSection key="summary" title="Profil" base={base} light={light} fs={fs}>
          <p style={{ fontSize: fs(12) + 'px', color: INK, lineHeight: '1.75' }}>{summary}</p>
        </BTSMainSection>
      ) : null

      case 'education': return hasEducation ? (
        <BTSMainSection key="education" title="Formation" base={base} light={light} fs={fs}>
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
        </BTSMainSection>
      ) : null

      case 'experience': return hasExperience ? (
        <BTSMainSection key="experience" title="Expériences & Stages" base={base} light={light} fs={fs}>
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
        </BTSMainSection>
      ) : null

      case 'projects': return hasProjects ? (
        <BTSMainSection key="projects" title="Projets scolaires" base={base} light={light} fs={fs}>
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
        </BTSMainSection>
      ) : null

      case 'extracurricular': return extracurricular.length > 0 ? (
        <BTSMainSection key="extracurricular" title="Extrascolaire & associatif" base={base} light={light} fs={fs}>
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
        </BTSMainSection>
      ) : null

      case 'custom': return customSections.length > 0 ? (
        <div key="custom">
          {customSections.map(sec => (
            <BTSMainSection key={sec.id} title={sec.title || 'Informations complémentaires'} base={base} light={light} fs={fs}>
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
            </BTSMainSection>
          ))}
        </div>
      ) : null

      default: return null
    }
  }

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', display: 'flex', background: '#fff', boxSizing: 'border-box' }}>

      {/* ── Sidebar ───────────────────────────────────────────── */}
      <div style={{ width: '222px', minHeight: '1123px', background: base, padding: '32px 18px', flexShrink: 0, color: '#fff', boxSizing: 'border-box' }}>

        {showPhoto && (
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', marginBottom: '12px', border: '3px solid rgba(255,255,255,0.3)', flexShrink: 0 }}>
            <img src={personal.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        )}

        <div style={{ fontSize: fs(14) + 'px', fontWeight: '800', lineHeight: '1.3', marginBottom: '3px' }}>{fullName}</div>
        {personal.title && (
          <div style={{ fontSize: fs(9) + 'px', color: 'rgba(255,255,255,0.6)', fontWeight: '500', marginBottom: '16px', lineHeight: '1.4' }}>
            {personal.title}
          </div>
        )}

        <BTSSBar />

        <BTSSideSection title="Contact" fs={fs}>
          {personal.email    && <BTSContactRow icon="✉"  text={personal.email}    fs={fs} strong />}
          {personal.phone    && <BTSContactRow icon="☎"  text={personal.phone}    fs={fs} strong />}
          {personal.city     && <BTSContactRow icon="⊙"  text={personal.city}     fs={fs} />}
          {personal.linkedin && <BTSContactRow icon="in" text={personal.linkedin} fs={fs} />}
        </BTSSideSection>

        {techSkills.length > 0 && (
          <>
            <BTSSBar />
            <BTSSideSection title="Compétences techniques" fs={fs}>
              {techSkills.map(s => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255,255,255,0.45)', flexShrink: 0 }} />
                  <span style={{ fontSize: fs(10) + 'px', color: 'rgba(255,255,255,0.85)' }}>{s}</span>
                </div>
              ))}
            </BTSSideSection>
          </>
        )}

        {hasLanguages && (
          <>
            <BTSSBar />
            <BTSSideSection title="Langues" fs={fs}>
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                  <span style={{ fontSize: fs(10) + 'px', fontWeight: '500' }}>{l.language}</span>
                  <span style={{ fontSize: fs(9) + 'px', background: 'rgba(255,255,255,0.12)', padding: '2px 6px', borderRadius: '100px', color: 'rgba(255,255,255,0.65)' }}>{l.level}</span>
                </div>
              ))}
            </BTSSideSection>
          </>
        )}

        {hasCerts && (
          <>
            <BTSSBar />
            <BTSSideSection title="Certifications" fs={fs}>
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '6px' }}>
                  <div style={{ fontSize: fs(10) + 'px', fontWeight: '600' }}>{c.name}</div>
                  {c.date && <div style={{ fontSize: fs(9) + 'px', color: 'rgba(255,255,255,0.45)', marginTop: '1px' }}>{c.date}</div>}
                </div>
              ))}
            </BTSSideSection>
          </>
        )}

        {softSkills.length > 0 && (
          <>
            <BTSSBar />
            <BTSSideSection title="Qualités" fs={fs}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                {softSkills.map(s => (
                  <span key={s} style={{ fontSize: fs(9) + 'px', background: 'rgba(255,255,255,0.1)', padding: '2px 7px', borderRadius: '100px', color: '#fff' }}>{s}</span>
                ))}
              </div>
            </BTSSideSection>
          </>
        )}
      </div>

      {/* ── Colonne principale ────────────────────────────────── */}
      <div style={{ flex: 1, padding: '32px 28px', minWidth: 0, boxSizing: 'border-box' }}>
        {orderedBodyKeys.map(key => renderBodySection(key))}
      </div>
    </div>
  )
}

/* ── Sous-composants ─────────────────────────────────────────────────────── */
function BTSSBar() {
  return <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '12px 0' }} />
}

function BTSSideSection({ title, children, fs }) {
  return (
    <div style={{ marginBottom: '10px' }}>
      <div style={{ fontSize: fs(8) + 'px', fontWeight: '800', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.38)', marginBottom: '7px' }}>
        {title}
      </div>
      {children}
    </div>
  )
}

/* strong = email et telephone, volontairement plus gros et pleinement blancs. */
function BTSContactRow({ icon, text, fs, strong }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', marginBottom: strong ? '7px' : '5px' }}>
      <span style={{ fontSize: fs(9) + 'px', color: 'rgba(255,255,255,0.6)', flexShrink: 0, marginTop: '1px' }}>{icon}</span>
      <span style={{
        fontSize: fs(strong ? 11 : 9) + 'px',
        fontWeight: strong ? 700 : 400,
        color: strong ? '#fff' : 'rgba(255,255,255,0.8)',
        lineHeight: '1.4', wordBreak: 'break-all',
      }}>{text}</span>
    </div>
  )
}

function BTSMainSection({ title, children, base, light, fs }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={{ fontSize: fs(10) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.2px', color: INK }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '2px', background: light, borderRadius: '1px' }} />
      </div>
      {children}
    </div>
  )
}
