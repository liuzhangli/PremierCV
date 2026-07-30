/* ─── Template "CV Premier Emploi" ──────────────────────────────────────────
   Cible : jeunes diplômés cherchant leur premier CDI.
   Design : pro et structuré. Barre latérale colorée ~30%, colonne blanche ~70%.
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
─────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'
import { INK, BulletList, joinMeta, dateRange, getExtracurricular, getCustomSections } from './shared'

export default function PremierEmploiTemplate({ cvData, accentColor, fontScale = 1, bulletStyle = 'disc', photoEnabled, sectionOrder = [] }) {
  const { personal, summary } = cvData
  const experience     = cvData.experience     || []
  const education      = cvData.education      || []
  const skills         = cvData.skills         || []
  const projects       = cvData.projects       || []
  const certifications = cvData.certifications || []
  const languages      = cvData.languages      || []
  const extracurricular = getExtracurricular(cvData)
  const customSections  = getCustomSections(cvData)

  const { base, dark, mid, light } = derivePalette(accentColor || '#0B2545')
  const fs = n => n * fontScale

  const fullName  = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const showPhoto = photoEnabled && personal.photo

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(p => p.name)
  const hasLanguages  = languages.some(l => l.language)
  const hasCerts      = certifications.some(c => c.name)

  const techSkills = skills.slice(0, 6)
  const softSkills = skills.slice(6)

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
          <div style={{ fontSize: fs(10) + 'px', color: INK, whiteSpace: 'nowrap', marginLeft: '10px', marginTop: '2px' }}>{dates}</div>
        )}
      </div>
      <BulletList text={description} bullet={bulletStyle} size={fs(11)} lineHeight={1.65} style={{ marginTop: '6px' }} />
      {link && <div style={{ fontSize: fs(10) + 'px', color: INK, marginTop: '2px' }}>{link}</div>}
    </div>
  )

  const renderBodySection = key => {
    switch (key) {
      case 'summary': return summary ? (
        <PEMainSection key="summary" title="Profil" base={base} light={light} fs={fs}>
          <p style={{ fontSize: fs(12) + 'px', color: INK, lineHeight: '1.75' }}>{summary}</p>
        </PEMainSection>
      ) : null

      case 'education': return hasEducation ? (
        <PEMainSection key="education" title="Formation" base={base} light={light} fs={fs}>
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
        </PEMainSection>
      ) : null

      case 'experience': return hasExperience ? (
        <PEMainSection key="experience" title="Expériences" base={base} light={light} fs={fs}>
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
        </PEMainSection>
      ) : null

      case 'projects': return hasProjects ? (
        <PEMainSection key="projects" title="Projets académiques" base={base} light={light} fs={fs}>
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
        </PEMainSection>
      ) : null

      case 'extracurricular': return extracurricular.length > 0 ? (
        <PEMainSection key="extracurricular" title="Extrascolaire & associatif" base={base} light={light} fs={fs}>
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
        </PEMainSection>
      ) : null

      case 'custom': return customSections.length > 0 ? (
        <div key="custom">
          {customSections.map(sec => (
            <PEMainSection key={sec.id} title={sec.title || 'Informations complémentaires'} base={base} light={light} fs={fs}>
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
            </PEMainSection>
          ))}
        </div>
      ) : null

      default: return null
    }
  }

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', display: 'flex', background: '#fff', boxSizing: 'border-box' }}>

      {/* ── Sidebar ──────────────────────────────────────────────── */}
      <div style={{ width: '234px', minHeight: '1123px', background: base, padding: '36px 20px', flexShrink: 0, color: '#fff', boxSizing: 'border-box' }}>

        {showPhoto && (
          <div style={{ width: '68px', height: '68px', borderRadius: '50%', overflow: 'hidden', marginBottom: '14px', border: '3px solid rgba(255,255,255,0.3)', flexShrink: 0 }}>
            <img src={personal.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        )}

        <div style={{ fontSize: fs(16) + 'px', fontWeight: '800', lineHeight: '1.25', marginBottom: '3px' }}>
          {fullName}
        </div>
        {personal.title && (
          <div style={{ fontSize: fs(10) + 'px', color: light, fontWeight: '500', marginBottom: '18px', lineHeight: '1.4' }}>
            {personal.title}
          </div>
        )}

        <SBar />

        <PESideSection title="Contact" fs={fs}>
          {personal.email    && <SideContactRow icon="✉"  text={personal.email}    light={light} fs={fs} strong />}
          {personal.phone    && <SideContactRow icon="☎"  text={personal.phone}    light={light} fs={fs} strong />}
          {personal.city     && <SideContactRow icon="⊙"  text={personal.city}     light={light} fs={fs} />}
          {personal.linkedin && <SideContactRow icon="in" text={personal.linkedin} light={light} fs={fs} />}
        </PESideSection>

        {techSkills.length > 0 && (
          <>
            <SBar />
            <PESideSection title="Compétences" fs={fs}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {techSkills.map(s => (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: light, flexShrink: 0 }} />
                    <span style={{ fontSize: fs(10) + 'px', color: 'rgba(255,255,255,0.9)' }}>{s}</span>
                  </div>
                ))}
              </div>
            </PESideSection>
          </>
        )}

        {hasCerts && (
          <>
            <SBar />
            <PESideSection title="Certifications" fs={fs}>
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '7px' }}>
                  <div style={{ fontSize: fs(10) + 'px', fontWeight: '600' }}>{c.name}</div>
                  {c.date && <div style={{ fontSize: fs(9) + 'px', color: light, marginTop: '1px' }}>{c.date}</div>}
                </div>
              ))}
            </PESideSection>
          </>
        )}

        {hasLanguages && (
          <>
            <SBar />
            <PESideSection title="Langues" fs={fs}>
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                  <span style={{ fontSize: fs(10) + 'px', fontWeight: '500' }}>{l.language}</span>
                  <span style={{ fontSize: fs(9) + 'px', background: 'rgba(255,255,255,0.15)', padding: '2px 7px', borderRadius: '100px', color: light }}>
                    {l.level}
                  </span>
                </div>
              ))}
            </PESideSection>
          </>
        )}

        {softSkills.length > 0 && (
          <>
            <SBar />
            <PESideSection title="Soft Skills" fs={fs}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {softSkills.map(s => (
                  <span key={s} style={{ fontSize: fs(9) + 'px', background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '3px 8px', borderRadius: '100px' }}>
                    {s}
                  </span>
                ))}
              </div>
            </PESideSection>
          </>
        )}
      </div>

      {/* ── Colonne principale ────────────────────────────────────── */}
      <div style={{ flex: 1, padding: '36px 32px', minWidth: 0, boxSizing: 'border-box' }}>
        {orderedBodyKeys.map(key => renderBodySection(key))}
      </div>
    </div>
  )
}

/* ── Sous-composants ─────────────────────────────────────────────────────── */
function SBar() {
  return <div style={{ height: '1px', background: 'rgba(255,255,255,0.12)', margin: '14px 0' }} />
}

function PESideSection({ title, children, fs }) {
  return (
    <div style={{ marginBottom: '12px' }}>
      <div style={{ fontSize: fs(8) + 'px', fontWeight: '800', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginBottom: '8px' }}>
        {title}
      </div>
      {children}
    </div>
  )
}

/* strong = email et telephone : plus gros, blancs pleins. */
function SideContactRow({ icon, text, light, fs, strong }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '7px', marginBottom: strong ? '8px' : '6px' }}>
      <span style={{ fontSize: fs(10) + 'px', color: light, flexShrink: 0, marginTop: '1px' }}>{icon}</span>
      <span style={{
        fontSize: fs(strong ? 11.5 : 10) + 'px',
        fontWeight: strong ? 700 : 400,
        color: strong ? '#fff' : 'rgba(255,255,255,0.8)',
        lineHeight: '1.4', wordBreak: 'break-all',
      }}>{text}</span>
    </div>
  )
}

function PEMainSection({ title, children, base, light, fs }) {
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
