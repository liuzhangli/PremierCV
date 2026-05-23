/* ─── Moderne template ───────────────────────────────────────────────────────
   Two-column layout: dark indigo-900 sidebar (left) + white content (right).
   Width is fixed at 794 px (A4) so html2pdf captures it correctly.
──────────────────────────────────────────────────────────────────────────── */

const SIDEBAR_BG = '#1e1b4b'    // indigo-950
const ACCENT     = '#818cf8'    // indigo-400
const ACCENT_DIM = '#4338ca'    // indigo-700 (for avatar bg)

export default function ModerneTemplate({ cvData }) {
  const { personal, summary, experience, education, skills, projects, certifications, languages } = cvData

  const fullName = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const initials = [personal.firstName?.[0], personal.lastName?.[0]].filter(Boolean).join('').toUpperCase() || 'CV'

  // Only render sections that have filled data
  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(e => e.name)
  const hasCerts      = certifications.some(e => e.name)
  const hasLanguages  = languages.some(e => e.language)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', display: 'flex', background: '#fff' }}>
      {/* ── Left sidebar ─────────────────────────────────────────── */}
      <div style={{ width: '280px', minHeight: '1123px', background: SIDEBAR_BG, padding: '36px 24px', flexShrink: 0, color: '#fff' }}>

        {/* Avatar */}
        <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: ACCENT_DIM, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', fontWeight: '700', color: '#fff', marginBottom: '16px' }}>
          {initials}
        </div>

        {/* Name & Title */}
        <div style={{ fontSize: '20px', fontWeight: '800', lineHeight: '1.2', letterSpacing: '-0.3px', marginBottom: '4px' }}>
          {fullName}
        </div>
        {personal.title && (
          <div style={{ fontSize: '11px', color: ACCENT, fontWeight: '500', marginBottom: '20px', lineHeight: '1.4' }}>
            {personal.title}
          </div>
        )}

        {/* Divider */}
        <SidebarDivider />

        {/* Contact */}
        <SidebarSection title="Contact">
          {personal.email    && <ContactItem icon="✉" text={personal.email} />}
          {personal.phone    && <ContactItem icon="☎" text={personal.phone} />}
          {personal.city     && <ContactItem icon="⊙" text={personal.city} />}
          {personal.linkedin && <ContactItem icon="in" text={personal.linkedin} mono />}
        </SidebarSection>

        {/* Skills */}
        {skills.length > 0 && (
          <>
            <SidebarDivider />
            <SidebarSection title="Compétences">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {skills.map(s => (
                  <span key={s} style={{ fontSize: '10px', background: 'rgba(129,140,248,0.2)', color: ACCENT, padding: '3px 8px', borderRadius: '100px', fontWeight: '500' }}>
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
            <SidebarSection title="Langues">
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '11px', fontWeight: '500' }}>{l.language}</span>
                  <span style={{ fontSize: '10px', color: ACCENT, background: 'rgba(129,140,248,0.15)', padding: '2px 7px', borderRadius: '100px' }}>
                    {l.level}
                  </span>
                </div>
              ))}
            </SidebarSection>
          </>
        )}

        {/* Certifications in sidebar */}
        {hasCerts && (
          <>
            <SidebarDivider />
            <SidebarSection title="Certifications">
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '8px' }}>
                  <div style={{ fontSize: '11px', fontWeight: '600' }}>{c.name}</div>
                  {c.organization && <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.55)', marginTop: '2px' }}>{c.organization}</div>}
                  {c.date && <div style={{ fontSize: '10px', color: ACCENT, marginTop: '2px' }}>{c.date}</div>}
                </div>
              ))}
            </SidebarSection>
          </>
        )}
      </div>

      {/* ── Right content column ──────────────────────────────────── */}
      <div style={{ flex: 1, padding: '36px 32px', minWidth: 0 }}>

        {/* Professional summary */}
        {summary && (
          <ContentSection title="Résumé professionnel">
            <p style={{ fontSize: '12px', color: '#4b5563', lineHeight: '1.7' }}>{summary}</p>
          </ContentSection>
        )}

        {/* Experience */}
        {hasExperience && (
          <ContentSection title="Expérience professionnelle">
            {experience.filter(e => e.position || e.company).map(e => (
              <div key={e.id} style={{ marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2px' }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: '#1e1b4b' }}>{e.position}</div>
                    <div style={{ fontSize: '12px', color: '#4338ca', fontWeight: '500', marginTop: '2px' }}>{e.company}</div>
                  </div>
                  <div style={{ fontSize: '10px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
                    {e.startDate}{e.startDate && (e.endDate || e.current) ? ' – ' : ''}{e.current ? 'Présent' : e.endDate}
                  </div>
                </div>
                {e.description && (
                  <ul style={{ margin: '6px 0 0 14px', padding: 0 }}>
                    {e.description.split('\n').filter(l => l.trim()).map((line, i) => (
                      <li key={i} style={{ fontSize: '11px', color: '#6b7280', lineHeight: '1.6', marginBottom: '2px' }}>
                        {line.trim()}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </ContentSection>
        )}

        {/* Education */}
        {hasEducation && (
          <ContentSection title="Formation">
            {education.filter(e => e.degree || e.school).map(e => (
              <div key={e.id} style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: '#1e1b4b' }}>{e.degree}</div>
                    <div style={{ fontSize: '12px', color: '#4338ca', fontWeight: '500', marginTop: '2px' }}>{e.school}</div>
                  </div>
                  <div style={{ fontSize: '10px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
                    {e.startDate}{e.startDate && e.endDate ? ' – ' : ''}{e.endDate}
                  </div>
                </div>
              </div>
            ))}
          </ContentSection>
        )}

        {/* Projects */}
        {hasProjects && (
          <ContentSection title="Projets">
            {projects.filter(p => p.name).map(p => (
              <div key={p.id} style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ fontSize: '13px', fontWeight: '700', color: '#1e1b4b' }}>{p.name}</div>
                {p.description && (
                  <div style={{ fontSize: '11px', color: '#6b7280', lineHeight: '1.6', marginTop: '3px' }}>{p.description}</div>
                )}
                {p.link && (
                  <div style={{ fontSize: '10px', color: '#4338ca', marginTop: '3px' }}>{p.link}</div>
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

function SidebarSection({ title, children }) {
  return (
    <div style={{ marginBottom: '12px' }}>
      <div style={{ fontSize: '9px', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginBottom: '10px' }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function ContactItem({ icon, text, mono }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '7px' }}>
      <span style={{ fontSize: '11px', color: '#818cf8', width: '14px', flexShrink: 0, marginTop: '1px' }}>{icon}</span>
      <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.4', wordBreak: 'break-all', fontFamily: mono ? 'monospace' : 'inherit' }}>
        {text}
      </span>
    </div>
  )
}

function ContentSection({ title, children }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={{ fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.2px', color: '#1e1b4b' }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '2px', background: '#e0e7ff', borderRadius: '2px' }} />
      </div>
      {children}
    </div>
  )
}
