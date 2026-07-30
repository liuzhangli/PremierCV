/* ─── Dynamique template ─────────────────────────────────────────────────────
   Full-width gradient header, then a two-column card layout.
   Left: Experience + Education + Projects.  Right: Skills + Languages + Certs.
   Width fixed at 794 px (A4).
──────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'
import { INK, BulletList, joinMeta, dateRange, getExtracurricular, getCustomSections } from './shared'

export default function DynamiqueTemplate({ cvData, accentColor, fontScale = 1, bulletStyle = 'disc', photoEnabled, sectionOrder = [] }) {
  const { personal, summary } = cvData
  const experience     = cvData.experience     || []
  const education      = cvData.education      || []
  const skills         = cvData.skills         || []
  const projects       = cvData.projects       || []
  const certifications = cvData.certifications || []
  const languages      = cvData.languages      || []
  const extracurricular = getExtracurricular(cvData)
  const customSections  = getCustomSections(cvData)

  const { base, dark, light } = derivePalette(accentColor || '#1D4ED8')
  const fs = n => n * fontScale

  const fullName = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const showPhoto = photoEnabled && personal.photo

  /* Email et téléphone en tête de liste et en gras : ce sont les deux
     informations qu'un recruteur cherche en premier. */
  const contactItems = [
    personal.email    && { icon: '✉', text: personal.email, strong: true },
    personal.phone    && { icon: '☎', text: personal.phone, strong: true },
    personal.city     && { icon: '⊙', text: personal.city },
    personal.linkedin && { icon: 'in', text: personal.linkedin },
  ].filter(Boolean)

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(e => e.name)
  const hasCerts      = certifications.some(e => e.name)
  const hasLanguages  = languages.some(e => e.language)

  const BODY_KEYS = ['experience', 'education', 'projects', 'extracurricular', 'custom']
  const orderedBodyKeys = sectionOrder.length > 0
    ? sectionOrder.filter(k => BODY_KEYS.includes(k))
    : BODY_KEYS

  const Entry = ({ title: t, subtitle, meta, dates, description, link }) => (
    <div style={{ marginBottom: '12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: fs(12) + 'px', fontWeight: '700', color: INK }}>{t}</div>
          {(subtitle || meta) && (
            <div style={{ fontSize: fs(11) + 'px', color: INK, fontWeight: '600', marginTop: '1px' }}>
              {joinMeta([subtitle, meta])}
            </div>
          )}
        </div>
        {dates && (
          <div style={{ fontSize: fs(9) + 'px', color: INK, whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>{dates}</div>
        )}
      </div>
      <BulletList text={description} bullet={bulletStyle} size={fs(10)} lineHeight={1.6} style={{ marginTop: '5px' }} />
      {link && <div style={{ fontSize: fs(9) + 'px', color: INK, marginTop: '2px' }}>{link}</div>}
    </div>
  )

  const renderBodySection = key => {
    switch (key) {
      case 'experience': return hasExperience ? (
        <DynCard key="experience" title="Expérience professionnelle" accentColor={base} fs={fs}>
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
        </DynCard>
      ) : null

      case 'education': return hasEducation ? (
        <DynCard key="education" title="Formation" accentColor={base} fs={fs}>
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
        </DynCard>
      ) : null

      case 'projects': return hasProjects ? (
        <DynCard key="projects" title="Projets" accentColor={dark} fs={fs}>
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
        </DynCard>
      ) : null

      case 'extracurricular': return extracurricular.length > 0 ? (
        <DynCard key="extracurricular" title="Extrascolaire & associatif" accentColor={base} fs={fs}>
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
        </DynCard>
      ) : null

      case 'custom': return customSections.length > 0 ? (
        <div key="custom">
          {customSections.map(sec => (
            <DynCard key={sec.id} title={sec.title || 'Informations complémentaires'} accentColor={dark} fs={fs}>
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
            </DynCard>
          ))}
        </div>
      ) : null

      default: return null
    }
  }

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', background: '#f8fafc', boxSizing: 'border-box' }}>

      {/* ── Gradient header ───────────────────────────────────────── */}
      <header style={{
        background: `linear-gradient(135deg, ${dark} 0%, ${base} 100%)`,
        padding: '40px 44px 36px',
        color: '#fff',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '20px',
      }}>
        {showPhoto && (
          <div style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '2px solid rgba(255,255,255,0.35)', marginTop: '2px' }}>
            <img src={personal.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        )}
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: fs(32) + 'px', fontWeight: '800', letterSpacing: '-0.5px', lineHeight: '1.1' }}>
            {fullName}
          </div>
          {personal.title && (
            <div style={{ fontSize: fs(14) + 'px', fontWeight: '400', color: 'rgba(255,255,255,0.85)', marginTop: '6px' }}>
              {personal.title}
            </div>
          )}

          {contactItems.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '18px' }}>
              {contactItems.map((c, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: '5px', borderRadius: '100px',
                  background: c.strong ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.18)',
                  padding: c.strong ? '5px 14px' : '4px 12px',
                }}>
                  <span style={{ fontSize: fs(10) + 'px' }}>{c.icon}</span>
                  <span style={{ fontSize: fs(c.strong ? 11.5 : 10) + 'px', fontWeight: c.strong ? 700 : 400, color: '#fff' }}>{c.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* ── Summary banner ────────────────────────────────────────── */}
      {summary && (
        <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '18px 44px' }}>
          <p style={{ fontSize: fs(12) + 'px', color: INK, lineHeight: '1.7', margin: 0 }}>{summary}</p>
        </div>
      )}

      {/* ── Two-column body ───────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: '0', padding: '24px 28px', alignItems: 'flex-start' }}>

        {/* Left column — reorderable */}
        <div style={{ flex: '0 0 58%', paddingRight: '12px', boxSizing: 'border-box' }}>
          {orderedBodyKeys.map(key => renderBodySection(key))}
        </div>

        {/* Right column — fixed */}
        <div style={{ flex: '0 0 42%', paddingLeft: '12px', boxSizing: 'border-box' }}>
          {skills.length > 0 && (
            <DynCard title="Compétences" accentColor={dark} fs={fs}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {skills.map(s => (
                  <span key={s} style={{ fontSize: fs(10) + 'px', padding: '3px 9px', background: light, color: INK, borderRadius: '100px', fontWeight: '500' }}>
                    {s}
                  </span>
                ))}
              </div>
            </DynCard>
          )}

          {hasLanguages && (
            <DynCard title="Langues" accentColor={dark} fs={fs}>
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '7px' }}>
                  <span style={{ fontSize: fs(11) + 'px', fontWeight: '600', color: INK }}>{l.language}</span>
                  <span style={{ fontSize: fs(9) + 'px', background: light, color: INK, padding: '2px 8px', borderRadius: '100px', fontWeight: '600' }}>
                    {l.level}
                  </span>
                </div>
              ))}
            </DynCard>
          )}

          {hasCerts && (
            <DynCard title="Certifications" accentColor={base} fs={fs}>
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '8px' }}>
                  <div style={{ fontSize: fs(11) + 'px', fontWeight: '700', color: INK }}>{c.name}</div>
                  {c.organization && <div style={{ fontSize: fs(10) + 'px', color: INK, marginTop: '1px' }}>{c.organization}</div>}
                  {c.date && <div style={{ fontSize: fs(9) + 'px', color: INK, marginTop: '1px' }}>{c.date}</div>}
                </div>
              ))}
            </DynCard>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Card sub-component ────────────────────────────────────────────────────── */
function DynCard({ title, accentColor, children, fs }) {
  return (
    <div style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 1px 6px rgba(0,0,0,0.07)', marginBottom: '16px', overflow: 'hidden' }}>
      <div style={{ padding: '10px 16px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ width: '3px', height: '16px', background: accentColor, borderRadius: '2px', flexShrink: 0 }} />
        <div style={{ fontSize: fs(10) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', color: INK }}>
          {title}
        </div>
      </div>
      <div style={{ padding: '14px 16px' }}>
        {children}
      </div>
    </div>
  )
}
