/* ─── Template "CV BTS" ───────────────────────────────────────────────────────
   Cible : étudiants en BTS cherchant une alternance, un stage ou un premier poste.
   Design : pro et structuré. Sidebar navy (#1A3B6E) ~28%, colonne blanche ~72%.
   794 px de large (A4).
─────────────────────────────────────────────────────────────────────────── */

const NAVY       = '#1A3B6E'
const NAVY_DARK  = '#102448'
const NAVY_LIGHT = '#E8EFF8'
const ACCENT     = '#2A6DB5'

export default function BTSTemplate({ cvData }) {
  const { personal, summary, experience, education, skills, languages, certifications, projects } = cvData

  const fullName  = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const initials  = [personal.firstName?.[0], personal.lastName?.[0]].filter(Boolean).join('').toUpperCase() || 'CV'

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(p => p.name)
  const hasLanguages  = languages.some(l => l.language)
  const hasCerts      = certifications.some(c => c.name)

  // Compétences techniques (7 premières) vs qualités (reste)
  const techSkills = skills.slice(0, 7)
  const softSkills = skills.slice(7)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', display: 'flex', background: '#fff' }}>

      {/* ── Sidebar navy ──────────────────────────────────────── */}
      <div style={{ width: '222px', minHeight: '1123px', background: NAVY, padding: '32px 18px', flexShrink: 0, color: '#fff', boxSizing: 'border-box' }}>

        {/* Avatar */}
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: NAVY_DARK, border: '3px solid rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: '800', color: '#fff', marginBottom: '12px' }}>
          {initials}
        </div>

        <div style={{ fontSize: '14px', fontWeight: '800', lineHeight: '1.3', marginBottom: '3px' }}>{fullName}</div>
        {personal.title && (
          <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.6)', fontWeight: '500', marginBottom: '16px', lineHeight: '1.4' }}>
            {personal.title}
          </div>
        )}

        <BTSSBar />

        {/* Contact */}
        <BTSSideSection title="Contact">
          {personal.email    && <BTSContactRow icon="✉"  text={personal.email} />}
          {personal.phone    && <BTSContactRow icon="☎"  text={personal.phone} />}
          {personal.city     && <BTSContactRow icon="⊙"  text={personal.city} />}
          {personal.linkedin && <BTSContactRow icon="in" text={personal.linkedin} />}
        </BTSSideSection>

        {/* Compétences techniques */}
        {techSkills.length > 0 && (
          <>
            <BTSSBar />
            <BTSSideSection title="Compétences techniques">
              {techSkills.map(s => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255,255,255,0.45)', flexShrink: 0 }} />
                  <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.85)' }}>{s}</span>
                </div>
              ))}
            </BTSSideSection>
          </>
        )}

        {/* Langues */}
        {hasLanguages && (
          <>
            <BTSSBar />
            <BTSSideSection title="Langues">
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                  <span style={{ fontSize: '10px', fontWeight: '500' }}>{l.language}</span>
                  <span style={{ fontSize: '9px', background: 'rgba(255,255,255,0.12)', padding: '2px 6px', borderRadius: '100px', color: 'rgba(255,255,255,0.65)' }}>{l.level}</span>
                </div>
              ))}
            </BTSSideSection>
          </>
        )}

        {/* Certifications */}
        {hasCerts && (
          <>
            <BTSSBar />
            <BTSSideSection title="Certifications">
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '6px' }}>
                  <div style={{ fontSize: '10px', fontWeight: '600' }}>{c.name}</div>
                  {c.date && <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.45)', marginTop: '1px' }}>{c.date}</div>}
                </div>
              ))}
            </BTSSideSection>
          </>
        )}

        {/* Soft skills */}
        {softSkills.length > 0 && (
          <>
            <BTSSBar />
            <BTSSideSection title="Qualités">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                {softSkills.map(s => (
                  <span key={s} style={{ fontSize: '9px', background: 'rgba(255,255,255,0.1)', padding: '2px 7px', borderRadius: '100px', color: '#fff' }}>{s}</span>
                ))}
              </div>
            </BTSSideSection>
          </>
        )}
      </div>

      {/* ── Colonne principale ────────────────────────────────── */}
      <div style={{ flex: 1, padding: '32px 28px', minWidth: 0 }}>

        {/* Profil */}
        {summary && (
          <BTSMainSection title="Profil">
            <p style={{ fontSize: '12px', color: '#4b5563', lineHeight: '1.75' }}>{summary}</p>
          </BTSMainSection>
        )}

        {/* Formation */}
        {hasEducation && (
          <BTSMainSection title="Formation">
            {education.filter(e => e.degree || e.school).map(e => (
              <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: '#1f2937' }}>{e.degree}</div>
                  <div style={{ fontSize: '11px', color: ACCENT, fontWeight: '600', marginTop: '1px' }}>{e.school}</div>
                </div>
                <div style={{ fontSize: '10px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '10px', marginTop: '2px' }}>
                  {e.startDate}{e.startDate && e.endDate ? ' – ' : ''}{e.endDate}
                </div>
              </div>
            ))}
          </BTSMainSection>
        )}

        {/* Expériences & Stages */}
        {hasExperience && (
          <BTSMainSection title="Expériences & Stages">
            {experience.filter(e => e.position || e.company).map(e => (
              <div key={e.id} style={{ marginBottom: '14px', paddingBottom: '14px', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: '#1f2937' }}>{e.position}</div>
                    <div style={{ fontSize: '11px', color: ACCENT, fontWeight: '600', marginTop: '1px' }}>{e.company}</div>
                  </div>
                  <div style={{ fontSize: '10px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
                    {e.startDate}{e.startDate && (e.endDate || e.current) ? ' – ' : ''}{e.current ? 'Présent' : e.endDate}
                  </div>
                </div>
                {e.description && (
                  <ul style={{ margin: '6px 0 0 14px', padding: 0 }}>
                    {e.description.split('\n').filter(l => l.trim()).map((line, i) => (
                      <li key={i} style={{ fontSize: '11px', color: '#6b7280', lineHeight: '1.65', marginBottom: '2px' }}>{line.trim()}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </BTSMainSection>
        )}

        {/* Projets scolaires */}
        {hasProjects && (
          <BTSMainSection title="Projets scolaires">
            {projects.filter(p => p.name).map(p => (
              <div key={p.id} style={{ marginBottom: '10px' }}>
                <div style={{ fontSize: '13px', fontWeight: '700', color: '#1f2937' }}>{p.name}</div>
                {p.description && (
                  <div style={{ fontSize: '11px', color: '#6b7280', lineHeight: '1.65', marginTop: '3px' }}>{p.description}</div>
                )}
                {p.link && <div style={{ fontSize: '10px', color: ACCENT, marginTop: '2px' }}>{p.link}</div>}
              </div>
            ))}
          </BTSMainSection>
        )}
      </div>
    </div>
  )
}

/* ── Sous-composants ─────────────────────────────────────────────────────── */

function BTSSBar() {
  return <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '12px 0' }} />
}

function BTSSideSection({ title, children }) {
  return (
    <div style={{ marginBottom: '10px' }}>
      <div style={{ fontSize: '8px', fontWeight: '800', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.38)', marginBottom: '7px' }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function BTSContactRow({ icon, text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', marginBottom: '5px' }}>
      <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.45)', flexShrink: 0, marginTop: '1px' }}>{icon}</span>
      <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.4', wordBreak: 'break-all' }}>{text}</span>
    </div>
  )
}

function BTSMainSection({ title, children }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={{ fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.2px', color: NAVY }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '2px', background: NAVY_LIGHT, borderRadius: '1px' }} />
      </div>
      {children}
    </div>
  )
}
