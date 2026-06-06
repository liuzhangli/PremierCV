/* ─── Moderne template ───────────────────────────────────────────────────────
   Two-column layout: dark sidebar (left) + white content (right).
   Width is fixed at 794 px (A4) so html2pdf captures it correctly.
   Accepts: accentColor (hex string) and fontScale (0.88 | 1.0 | 1.12).
──────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'

export default function ModerneTemplate({ cvData, accentColor, fontScale = 1 }) {
  const { personal, summary, experience, education, skills, projects, certifications, languages } = cvData
  const { xdark, base, mid, bright, light } = derivePalette(accentColor || '#4338ca')
  const fs = n => n * fontScale

  const fullName = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const initials = [personal.firstName?.[0], personal.lastName?.[0]].filter(Boolean).join('').toUpperCase() || 'CV'

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(e => e.name)
  const hasCerts      = certifications.some(e => e.name)
  const hasLanguages  = languages.some(e => e.language)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', display: 'flex', background: '#fff' }}>

      {/* ── Left sidebar ─────────────────────────────────────────── */}
      <div style={{ width: '280px', minHeight: '1123px', background: xdark, padding: '36px 24px', flexShrink: 0, color: '#fff' }}>

        {/* Avatar */}
        <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: base, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: fs(26) + 'px', fontWeight: '700', color: '#fff', marginBottom: '16px' }}>
          {initials}
        </div>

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

        {/* Contact */}
        <SidebarSection title="Contact" fs={fs}>
          {personal.email    && <ContactItem icon="✉"  text={personal.email}    bright={bright} fs={fs} />}
          {personal.phone    && <ContactItem icon="☎"  text={personal.phone}    bright={bright} fs={fs} />}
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
                  <span key={s} style={{ fontSize: fs(10) + 'px', background: bright + '33', color: bright, padding: '3px 8px', borderRadius: '100px', fontWeight: '500' }}>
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
                  <span style={{ fontSize: fs(10) + 'px', color: bright, background: bright + '26', padding: '2px 7px', borderRadius: '100px' }}>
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
                  {c.organization && <div style={{ fontSize: fs(10) + 'px', color: 'rgba(255,255,255,0.55)', marginTop: '2px' }}>{c.organization}</div>}
                  {c.date && <div style={{ fontSize: fs(10) + 'px', color: bright, marginTop: '2px' }}>{c.date}</div>}
                </div>
              ))}
            </SidebarSection>
          </>
        )}
      </div>

      {/* ── Right content column ──────────────────────────────────── */}
      <div style={{ flex: 1, padding: '36px 32px', minWidth: 0 }}>

        {summary && (
          <ContentSection title="Résumé professionnel" base={xdark} light={light} fs={fs}>
            <p style={{ fontSize: fs(12) + 'px', color: '#4b5563', lineHeight: '1.7' }}>{summary}</p>
          </ContentSection>
        )}

        {hasExperience && (
          <ContentSection title="Expérience professionnelle" base={xdark} light={light} fs={fs}>
            {experience.filter(e => e.position || e.company).map(e => (
              <div key={e.id} style={{ marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2px' }}>
                  <div>
                    <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: xdark }}>{e.position}</div>
                    <div style={{ fontSize: fs(12) + 'px', color: mid, fontWeight: '500', marginTop: '2px' }}>{e.company}</div>
                  </div>
                  <div style={{ fontSize: fs(10) + 'px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
                    {e.startDate}{e.startDate && (e.endDate || e.current) ? ' – ' : ''}{e.current ? 'Présent' : e.endDate}
                  </div>
                </div>
                {e.description && (
                  <ul style={{ margin: '6px 0 0 14px', padding: 0 }}>
                    {e.description.split('\n').filter(l => l.trim()).map((line, i) => (
                      <li key={i} style={{ fontSize: fs(11) + 'px', color: '#6b7280', lineHeight: '1.6', marginBottom: '2px' }}>
                        {line.trim()}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </ContentSection>
        )}

        {hasEducation && (
          <ContentSection title="Formation" base={xdark} light={light} fs={fs}>
            {education.filter(e => e.degree || e.school).map(e => (
              <div key={e.id} style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: xdark }}>{e.degree}</div>
                    <div style={{ fontSize: fs(12) + 'px', color: mid, fontWeight: '500', marginTop: '2px' }}>{e.school}</div>
                  </div>
                  <div style={{ fontSize: fs(10) + 'px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
                    {e.startDate}{e.startDate && e.endDate ? ' – ' : ''}{e.endDate}
                  </div>
                </div>
              </div>
            ))}
          </ContentSection>
        )}

        {hasProjects && (
          <ContentSection title="Projets" base={xdark} light={light} fs={fs}>
            {projects.filter(p => p.name).map(p => (
              <div key={p.id} style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: xdark }}>{p.name}</div>
                {p.description && (
                  <div style={{ fontSize: fs(11) + 'px', color: '#6b7280', lineHeight: '1.6', marginTop: '3px' }}>{p.description}</div>
                )}
                {p.link && (
                  <div style={{ fontSize: fs(10) + 'px', color: mid, marginTop: '3px' }}>{p.link}</div>
                )}
              </div>
            ))}
          </ContentSection>
        )}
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
      <div style={{ fontSize: fs(9) + 'px', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginBottom: '10px' }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function ContactItem({ icon, text, bright, fs, mono }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '7px' }}>
      <span style={{ fontSize: fs(11) + 'px', color: bright, width: '14px', flexShrink: 0, marginTop: '1px' }}>{icon}</span>
      <span style={{ fontSize: fs(10) + 'px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.4', wordBreak: 'break-all', fontFamily: mono ? 'monospace' : 'inherit' }}>
        {text}
      </span>
    </div>
  )
}

function ContentSection({ title, children, base, light, fs }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={{ fontSize: fs(11) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.2px', color: base }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '2px', background: light, borderRadius: '2px' }} />
      </div>
      {children}
    </div>
  )
}
