/* ─── Template "CV Job Étudiant" ─────────────────────────────────────────────
   Cible : étudiants cherchant un job d'appoint (restauration, retail…).
   Design : moderne et chaleureux. Deux colonnes, pastille "DISPONIBLE".
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
─────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'
import { INK, BulletList, joinMeta, dateRange, getExtracurricular, getCustomSections } from './shared'

export default function JobEtudiantTemplate({ cvData, accentColor, fontScale = 1, bulletStyle = 'disc', photoEnabled, sectionOrder = [] }) {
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

  const firstName = personal.firstName || 'Prénom'
  const lastName  = personal.lastName  || 'Nom'
  const showPhoto = photoEnabled && personal.photo
  const formation = education.find(e => e.degree)?.degree || personal.title || ''

  const hasExperience = experience.some(e => e.position || e.company)
  const hasLanguages  = languages.some(l => l.language)
  const hasCerts      = certifications.some(c => c.name)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(p => p.name)

  const BODY_KEYS = ['experience', 'education', 'projects', 'extracurricular', 'custom']
  const orderedBodyKeys = sectionOrder.length > 0
    ? sectionOrder.filter(k => BODY_KEYS.includes(k))
    : BODY_KEYS

  const BodyHeading = ({ children, first }) => (
    <div style={{ fontSize: fs(10) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: INK, marginBottom: '12px', marginTop: first ? 0 : '20px' }}>
      {children}
    </div>
  )

  const Entry = ({ title: t, subtitle, meta, dates, description, link }) => (
    <div style={{ marginBottom: '14px' }}>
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
      <BulletList text={description} bullet={bulletStyle} size={fs(11)} lineHeight={1.6} style={{ marginTop: '5px' }} />
      {link && <div style={{ fontSize: fs(10) + 'px', color: INK, marginTop: '2px' }}>{link}</div>}
    </div>
  )

  const renderBodySection = key => {
    switch (key) {
      case 'experience': return (
        <div key="experience">
          <BodyHeading first>Expériences</BodyHeading>
          {hasExperience ? (
            experience.filter(e => e.position || e.company).map(e => (
              <Entry
                key={e.id}
                title={e.position}
                subtitle={e.company}
                meta={e.location}
                dates={dateRange(e.startDate, e.endDate, e.current)}
                description={e.description}
              />
            ))
          ) : (
            <p style={{ fontSize: fs(12) + 'px', color: '#cbd5e1', fontStyle: 'italic' }}>
              Ajoutez vos expériences dans le formulaire
            </p>
          )}
        </div>
      )

      case 'education': return hasEducation ? (
        <div key="education">
          <BodyHeading>Formation</BodyHeading>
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
        </div>
      ) : null

      case 'projects': return hasProjects ? (
        <div key="projects">
          <BodyHeading>Projets</BodyHeading>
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
        </div>
      ) : null

      case 'extracurricular': return extracurricular.length > 0 ? (
        <div key="extracurricular">
          <BodyHeading>Extrascolaire & associatif</BodyHeading>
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
        </div>
      ) : null

      case 'custom': return customSections.length > 0 ? (
        <div key="custom">
          {customSections.map(sec => (
            <div key={sec.id}>
              <BodyHeading>{sec.title || 'Informations complémentaires'}</BodyHeading>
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
            </div>
          ))}
        </div>
      ) : null

      default: return null
    }
  }

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', display: 'flex', flexDirection: 'column', background: '#fff', boxSizing: 'border-box' }}>

      {/* ── En-tête ──────────────────────────────────────────────── */}
      <header style={{ padding: '28px 36px 24px', background: '#fff', borderBottom: `3px solid ${base}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {showPhoto && (
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: `2px solid ${base}40` }}>
              <img src={personal.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          )}
          <div>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: fs(22) + 'px', fontWeight: '800', color: INK, lineHeight: '1.15' }}>
              {firstName} {lastName}
            </div>
            {formation && (
              <div style={{ fontSize: fs(11) + 'px', color: INK, marginTop: '3px', fontWeight: '500' }}>
                {formation}
              </div>
            )}
            <div style={{ display: 'flex', gap: '10px', marginTop: '5px', flexWrap: 'wrap' }}>
              {personal.email && <ContactChip icon="✉" text={personal.email} base={base} fs={fs} strong />}
              {personal.phone && <ContactChip icon="☎" text={personal.phone} base={base} fs={fs} strong />}
              {personal.city  && <ContactChip icon="⊙" text={personal.city}  base={base} fs={fs} />}
            </div>
          </div>
        </div>

        {/* Pastille DISPONIBLE */}
        <div style={{ flexShrink: 0, textAlign: 'center' }}>
          <div style={{ background: base, color: '#fff', padding: '10px 20px', borderRadius: '100px', fontSize: fs(12) + 'px', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase', boxShadow: `0 4px 14px ${base}55` }}>
            ✓ Disponible
          </div>
          {personal.linkedin && (
            <div style={{ fontSize: fs(9) + 'px', color: INK, marginTop: '6px', maxWidth: '140px' }}>
              {personal.linkedin}
            </div>
          )}
        </div>
      </header>

      {/* ── Corps deux colonnes ──────────────────────────────────── */}
      <div style={{ display: 'flex', flex: 1 }}>

        {/* Colonne gauche (sidebar) */}
        <div style={{ width: '260px', flexShrink: 0, background: pale, padding: '24px 20px', borderRight: `1px solid ${base}25`, boxSizing: 'border-box' }}>

          <JESection title="Disponibilités" base={base} dark={dark} fs={fs}>
            {summary ? (
              <p style={{ fontSize: fs(11) + 'px', color: INK, lineHeight: '1.7' }}>{summary}</p>
            ) : (
              <p style={{ fontSize: fs(11) + 'px', color: '#9ca3af', fontStyle: 'italic' }}>
                Week-ends, vacances scolaires…
              </p>
            )}
          </JESection>

          {skills.length > 0 && (
            <JESection title="Compétences" base={base} dark={dark} fs={fs}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {skills.map(s => (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: base, flexShrink: 0 }} />
                    <span style={{ fontSize: fs(11) + 'px', color: INK, fontWeight: '500' }}>{s}</span>
                  </div>
                ))}
              </div>
            </JESection>
          )}

          {hasLanguages && (
            <JESection title="Langues" base={base} dark={dark} fs={fs}>
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: fs(11) + 'px', fontWeight: '600', color: INK }}>{l.language}</span>
                  <span style={{ fontSize: fs(9) + 'px', background: light, color: INK, padding: '2px 7px', borderRadius: '100px', fontWeight: '700' }}>
                    {l.level}
                  </span>
                </div>
              ))}
            </JESection>
          )}

          {hasCerts && (
            <JESection title="Certifications" base={base} dark={dark} fs={fs}>
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '7px' }}>
                  <div style={{ fontSize: fs(11) + 'px', fontWeight: '600', color: INK }}>{c.name}</div>
                  {c.organization && <div style={{ fontSize: fs(10) + 'px', color: INK }}>{c.organization}</div>}
                  {c.date && <div style={{ fontSize: fs(9) + 'px', color: INK }}>{c.date}</div>}
                </div>
              ))}
            </JESection>
          )}
        </div>

        {/* Colonne droite (body) */}
        <div style={{ flex: 1, minWidth: 0, padding: '24px 28px', boxSizing: 'border-box' }}>
          {orderedBodyKeys.map(key => renderBodySection(key))}
        </div>
      </div>
    </div>
  )
}

/* ── Sous-composants ─────────────────────────────────────────────────────── */
/* strong = email et telephone : plus gros et en gras. */
function ContactChip({ icon, text, base, fs, strong }) {
  return (
    <span style={{
      fontSize: fs(strong ? 11.5 : 10) + 'px', color: INK, fontWeight: strong ? 700 : 400,
      display: 'flex', alignItems: 'center', gap: '3px',
    }}>
      <span style={{ color: INK }}>{icon}</span> {text}
    </span>
  )
}

function JESection({ title, children, base, dark, fs }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ fontSize: fs(9) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: INK, marginBottom: '10px', paddingBottom: '4px', borderBottom: `2px solid ${base}` }}>
        {title}
      </div>
      {children}
    </div>
  )
}
