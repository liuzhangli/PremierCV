/* ─── Moderne template ───────────────────────────────────────────────────────
   Two-column layout: dark sidebar (left) + white content (right).
   Width is fixed at 794 px (A4) so html2pdf captures it correctly.
   Accepts: accentColor (hex string), fontScale (0.75 → 1.40), bulletStyle.

   Toutes les polices du corps sont noires (INK). Seule la colonne de gauche,
   posée sur un aplat sombre, garde un texte blanc — sinon illisible.
──────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'
import { INK, BulletList, joinMeta, dateRange, getExtracurricular, getCustomSections } from './shared'

export default function ModerneTemplate({ cvData, accentColor, fontScale = 1, bulletStyle = 'disc', photoEnabled, sectionOrder = [] }) {
  const { personal, summary } = cvData
  const experience     = cvData.experience     || []
  const education      = cvData.education      || []
  const skills         = cvData.skills         || []
  const projects       = cvData.projects       || []
  const certifications = cvData.certifications || []
  const languages      = cvData.languages      || []
  const extracurricular = getExtracurricular(cvData)
  const customSections  = getCustomSections(cvData)

  const { xdark, base, mid, bright, light } = derivePalette(accentColor || '#1B3A6B')
  const fs = n => n * fontScale

  const fullName = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const showPhoto = photoEnabled && personal.photo

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(e => e.name)
  const hasCerts      = certifications.some(e => e.name)
  const hasLanguages  = languages.some(e => e.language)

  const BODY_KEYS = ['summary', 'experience', 'education', 'projects', 'extracurricular', 'custom']
  const orderedBodyKeys = sectionOrder.length > 0
    ? sectionOrder.filter(k => BODY_KEYS.includes(k))
    : BODY_KEYS

  /* En-tête d'entrée commun à toutes les rubriques du corps :
     titre à gauche, dates à droite, sous-titre et lieu en dessous. */
  const Entry = ({ title, subtitle, meta, dates, description, link }) => (
    <div style={{ marginBottom: '14px', paddingBottom: '14px', borderBottom: '1px solid #e5e7eb' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
        <div style={{ minWidth: 0 }}>
          {title && <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: INK }}>{title}</div>}
          {subtitle && <div style={{ fontSize: fs(12) + 'px', color: INK, fontWeight: '500', marginTop: '2px' }}>{subtitle}</div>}
        </div>
        {dates && (
          <div style={{ fontSize: fs(10) + 'px', color: INK, whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
            {dates}
          </div>
        )}
      </div>
      {meta && <div style={{ fontSize: fs(10) + 'px', color: INK, marginTop: '2px' }}>{meta}</div>}
      <BulletList text={description} bullet={bulletStyle} size={fs(11)} style={{ marginTop: '6px' }} />
      {link && <div style={{ fontSize: fs(10) + 'px', color: INK, marginTop: '3px' }}>{link}</div>}
    </div>
  )

  const renderBodySection = key => {
    switch (key) {
      case 'summary': return summary ? (
        <ContentSection key="summary" title="Résumé professionnel" light={light} fs={fs}>
          <p style={{ fontSize: fs(12) + 'px', color: INK, lineHeight: '1.7', margin: 0 }}>{summary}</p>
        </ContentSection>
      ) : null

      case 'experience': return hasExperience ? (
        <ContentSection key="experience" title="Expérience professionnelle" light={light} fs={fs}>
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
        </ContentSection>
      ) : null

      case 'education': return hasEducation ? (
        <ContentSection key="education" title="Formation" light={light} fs={fs}>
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
        </ContentSection>
      ) : null

      case 'projects': return hasProjects ? (
        <ContentSection key="projects" title="Projets" light={light} fs={fs}>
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
        </ContentSection>
      ) : null

      case 'extracurricular': return extracurricular.length > 0 ? (
        <ContentSection key="extracurricular" title="Extrascolaire & associatif" light={light} fs={fs}>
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
        </ContentSection>
      ) : null

      case 'custom': return customSections.length > 0 ? (
        <div key="custom">
          {customSections.map(sec => (
            <ContentSection key={sec.id} title={sec.title || 'Informations complémentaires'} light={light} fs={fs}>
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
            </ContentSection>
          ))}
        </div>
      ) : null

      default: return null
    }
  }

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', display: 'flex', background: '#fff', boxSizing: 'border-box' }}>

      {/* ── Left sidebar ─────────────────────────────────────────── */}
      <div style={{ width: '280px', minHeight: '1123px', background: xdark, padding: '36px 24px', flexShrink: 0, color: '#fff', boxSizing: 'border-box' }}>

        {/* Avatar / Photo */}
        {showPhoto && (
          <div style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', marginBottom: '16px', border: '2px solid rgba(255,255,255,0.3)', flexShrink: 0 }}>
            <img src={personal.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        )}

        {/* Name & Title */}
        <div style={{ fontSize: fs(20) + 'px', fontWeight: '800', lineHeight: '1.2', letterSpacing: '-0.3px', marginBottom: '4px' }}>
          {fullName}
        </div>
        {personal.title && (
          <div style={{ fontSize: fs(11) + 'px', color: bright, fontWeight: '500', marginBottom: '20px', lineHeight: '1.4' }}>
            {personal.title}
          </div>
        )}

        <SidebarDivider />

        {/* Contact — email et téléphone mis en avant : ce sont les deux
            informations que le recruteur doit trouver en une seconde. */}
        <SidebarSection title="Contact" fs={fs}>
          {personal.email    && <ContactItem icon="✉"  text={personal.email}    bright={bright} fs={fs} strong />}
          {personal.phone    && <ContactItem icon="☎"  text={personal.phone}    bright={bright} fs={fs} strong />}
          {personal.city     && <ContactItem icon="⊙"  text={personal.city}     bright={bright} fs={fs} />}
          {personal.linkedin && <ContactItem icon="in" text={personal.linkedin} bright={bright} fs={fs} mono />}
        </SidebarSection>

        {/* Skills */}
        {skills.length > 0 && (
          <>
            <SidebarDivider />
            <SidebarSection title="Compétences" fs={fs}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {skills.map(s => (
                  <span key={s} style={{ fontSize: fs(10) + 'px', background: bright + '33', color: '#fff', padding: '3px 8px', borderRadius: '100px', fontWeight: '500' }}>
                    {s}
                  </span>
                ))}
              </div>
            </SidebarSection>
          </>
        )}

        {/* Languages */}
        {hasLanguages && (
          <>
            <SidebarDivider />
            <SidebarSection title="Langues" fs={fs}>
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: fs(11) + 'px', fontWeight: '500' }}>{l.language}</span>
                  <span style={{ fontSize: fs(10) + 'px', color: '#fff', background: bright + '26', padding: '2px 7px', borderRadius: '100px' }}>
                    {l.level}
                  </span>
                </div>
              ))}
            </SidebarSection>
          </>
        )}

        {/* Certifications */}
        {hasCerts && (
          <>
            <SidebarDivider />
            <SidebarSection title="Certifications" fs={fs}>
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '8px' }}>
                  <div style={{ fontSize: fs(11) + 'px', fontWeight: '600' }}>{c.name}</div>
                  {c.organization && <div style={{ fontSize: fs(10) + 'px', color: 'rgba(255,255,255,0.8)', marginTop: '2px' }}>{c.organization}</div>}
                  {c.date && <div style={{ fontSize: fs(10) + 'px', color: bright, marginTop: '2px' }}>{c.date}</div>}
                </div>
              ))}
            </SidebarSection>
          </>
        )}
      </div>

      {/* ── Right content column ──────────────────────────────────── */}
      <div style={{ flex: 1, padding: '36px 32px', minWidth: 0, boxSizing: 'border-box' }}>
        {orderedBodyKeys.map(key => renderBodySection(key))}
      </div>
    </div>
  )
}

/* ── Sub-components ────────────────────────────────────────────────────────── */

function SidebarDivider() {
  return <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '16px 0' }} />
}

function SidebarSection({ title, children, fs }) {
  return (
    <div style={{ marginBottom: '12px' }}>
      <div style={{ fontSize: fs(9) + 'px', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '10px' }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function ContactItem({ icon, text, bright, fs, mono, strong }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: strong ? '9px' : '7px' }}>
      <span style={{ fontSize: fs(11) + 'px', color: bright, width: '14px', flexShrink: 0, marginTop: '1px' }}>{icon}</span>
      <span style={{
        fontSize: fs(strong ? 11.5 : 10) + 'px',
        fontWeight: strong ? 700 : 400,
        color: strong ? '#fff' : 'rgba(255,255,255,0.8)',
        lineHeight: '1.4', wordBreak: 'break-all',
        fontFamily: mono ? 'monospace' : 'inherit',
      }}>
        {text}
      </span>
    </div>
  )
}

function ContentSection({ title, children, light, fs }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={{ fontSize: fs(11) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.2px', color: INK }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '2px', background: light, borderRadius: '2px' }} />
      </div>
      {children}
    </div>
  )
}
