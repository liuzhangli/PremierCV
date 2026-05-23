/* ─── Dynamique template ─────────────────────────────────────────────────────
   Full-width teal→violet gradient header, then a two-column card layout.
   Left: Experience + Education.  Right: Skills + Languages + Projects + Certs.
   Width fixed at 794 px (A4).
──────────────────────────────────────────────────────────────────────────── */

export default function DynamiqueTemplate({ cvData }) {
  const { personal, summary, experience, education, skills, projects, certifications, languages } = cvData

  const fullName = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'

  const contactItems = [
    personal.city     && { icon: '⊙', text: personal.city },
    personal.email    && { icon: '✉', text: personal.email },
    personal.phone    && { icon: '☎', text: personal.phone },
    personal.linkedin && { icon: 'in', text: personal.linkedin },
  ].filter(Boolean)

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(e => e.name)
  const hasCerts      = certifications.some(e => e.name)
  const hasLanguages  = languages.some(e => e.language)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', background: '#f8fafc', boxSizing: 'border-box' }}>

      {/* ── Gradient header ───────────────────────────────────────── */}
      <header style={{
        background: 'linear-gradient(135deg, #0d9488 0%, #6d28d9 100%)',
        padding: '40px 44px 36px',
        color: '#fff',
      }}>
        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: '32px', fontWeight: '800', letterSpacing: '-0.5px', lineHeight: '1.1' }}>
          {fullName}
        </div>
        {personal.title && (
          <div style={{ fontSize: '14px', fontWeight: '400', color: 'rgba(255,255,255,0.85)', marginTop: '6px' }}>
            {personal.title}
          </div>
        )}

        {/* Contact pills */}
        {contactItems.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '18px' }}>
            {contactItems.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(4px)', padding: '4px 12px', borderRadius: '100px' }}>
                <span style={{ fontSize: '10px' }}>{c.icon}</span>
                <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.95)' }}>{c.text}</span>
              </div>
            ))}
          </div>
        )}
      </header>

      {/* ── Summary banner (if filled) ────────────────────────────── */}
      {summary && (
        <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '18px 44px' }}>
          <p style={{ fontSize: '12px', color: '#475569', lineHeight: '1.7', margin: 0 }}>{summary}</p>
        </div>
      )}

      {/* ── Two-column body ───────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: '0', padding: '24px 28px', alignItems: 'flex-start' }}>

        {/* Left column — Experience + Education */}
        <div style={{ flex: '0 0 58%', paddingRight: '12px', boxSizing: 'border-box' }}>
          {hasExperience && (
            <DynCard title="Expérience professionnelle" accentColor="#0d9488">
              {experience.filter(e => e.position || e.company).map((e, idx) => (
                <div key={e.id} style={{ marginBottom: idx < experience.length - 1 ? '14px' : 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a' }}>{e.position}</div>
                      <div style={{ fontSize: '11px', color: '#0d9488', fontWeight: '600', marginTop: '1px' }}>{e.company}</div>
                    </div>
                    <div style={{ fontSize: '9px', color: '#94a3b8', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
                      {e.startDate}{e.startDate && (e.endDate || e.current) ? '–' : ''}{e.current ? 'Présent' : e.endDate}
                    </div>
                  </div>
                  {e.description && (
                    <ul style={{ margin: '5px 0 0 14px', padding: 0 }}>
                      {e.description.split('\n').filter(l => l.trim()).map((line, i) => (
                        <li key={i} style={{ fontSize: '10px', color: '#475569', lineHeight: '1.6', marginBottom: '2px' }}>
                          {line.trim()}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </DynCard>
          )}

          {hasEducation && (
            <DynCard title="Formation" accentColor="#0d9488">
              {education.filter(e => e.degree || e.school).map(e => (
                <div key={e.id} style={{ marginBottom: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a' }}>{e.degree}</div>
                      <div style={{ fontSize: '11px', color: '#0d9488', fontWeight: '500', marginTop: '1px' }}>{e.school}</div>
                    </div>
                    <div style={{ fontSize: '9px', color: '#94a3b8', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
                      {e.startDate}{e.startDate && e.endDate ? '–' : ''}{e.endDate}
                    </div>
                  </div>
                </div>
              ))}
            </DynCard>
          )}

          {hasProjects && (
            <DynCard title="Projets" accentColor="#6d28d9">
              {projects.filter(p => p.name).map(p => (
                <div key={p.id} style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a' }}>{p.name}</div>
                  {p.description && (
                    <div style={{ fontSize: '10px', color: '#475569', lineHeight: '1.55', marginTop: '2px' }}>{p.description}</div>
                  )}
                  {p.link && <div style={{ fontSize: '9px', color: '#6d28d9', marginTop: '2px' }}>{p.link}</div>}
                </div>
              ))}
            </DynCard>
          )}
        </div>

        {/* Right column — Skills + Languages + Certifications */}
        <div style={{ flex: '0 0 42%', paddingLeft: '12px', boxSizing: 'border-box' }}>
          {skills.length > 0 && (
            <DynCard title="Compétences" accentColor="#6d28d9">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {skills.map(s => (
                  <span key={s} style={{ fontSize: '10px', padding: '3px 9px', background: '#ede9fe', color: '#6d28d9', borderRadius: '100px', fontWeight: '500' }}>
                    {s}
                  </span>
                ))}
              </div>
            </DynCard>
          )}

          {hasLanguages && (
            <DynCard title="Langues" accentColor="#6d28d9">
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '7px' }}>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: '#0f172a' }}>{l.language}</span>
                  <span style={{ fontSize: '9px', background: '#f5f3ff', color: '#6d28d9', padding: '2px 8px', borderRadius: '100px', fontWeight: '600' }}>
                    {l.level}
                  </span>
                </div>
              ))}
            </DynCard>
          )}

          {hasCerts && (
            <DynCard title="Certifications" accentColor="#0d9488">
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '8px' }}>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: '#0f172a' }}>{c.name}</div>
                  {c.organization && <div style={{ fontSize: '10px', color: '#64748b', marginTop: '1px' }}>{c.organization}</div>}
                  {c.date && <div style={{ fontSize: '9px', color: '#0d9488', marginTop: '1px' }}>{c.date}</div>}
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
function DynCard({ title, accentColor, children }) {
  return (
    <div style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 1px 6px rgba(0,0,0,0.07)', marginBottom: '16px', overflow: 'hidden' }}>
      {/* Card header bar */}
      <div style={{ padding: '10px 16px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ width: '3px', height: '16px', background: accentColor, borderRadius: '2px', flexShrink: 0 }} />
        <div style={{ fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', color: '#0f172a' }}>
          {title}
        </div>
      </div>
      {/* Card body */}
      <div style={{ padding: '14px 16px' }}>
        {children}
      </div>
    </div>
  )
}
