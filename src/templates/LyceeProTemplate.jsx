/* ─── Template "CV Lycée Pro" ─────────────────────────────────────────────────
   Cible : élèves en lycée professionnel cherchant un stage ou une alternance.
   Design : clair, simple, rassurant. Bandeau bleu ciel, colonne unique.
   794 px de large (A4).
─────────────────────────────────────────────────────────────────────────── */

const BLUE       = '#2272AF'
const BLUE_DARK  = '#1A5A8A'
const BLUE_LIGHT = '#E8F3FB'
const BLUE_BG    = '#F4F9FE'

export default function LyceeProTemplate({ cvData }) {
  const { personal, summary, experience, education, skills, languages, certifications, projects } = cvData

  const fullName  = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const initials  = [personal.firstName?.[0], personal.lastName?.[0]].filter(Boolean).join('').toUpperCase() || 'CV'

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasLanguages  = languages.some(l => l.language)
  const hasCerts      = certifications.some(c => c.name)
  const hasProjects   = projects.some(p => p.name)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', background: '#fff', boxSizing: 'border-box' }}>

      {/* ── En-tête ──────────────────────────────────────────── */}
      <header style={{ background: BLUE, padding: '30px 48px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Avatar */}
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: '800', color: '#fff', flexShrink: 0 }}>
            {initials}
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: '800', color: '#fff', lineHeight: '1.2' }}>{fullName}</div>
            {personal.title && <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.85)', marginTop: '4px', fontWeight: '500' }}>{personal.title}</div>}
          </div>
        </div>

        {/* Contact */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 22px', marginTop: '14px' }}>
          {personal.email    && <LPContactItem icon="✉"  text={personal.email} />}
          {personal.phone    && <LPContactItem icon="☎"  text={personal.phone} />}
          {personal.city     && <LPContactItem icon="⊙"  text={personal.city} />}
          {personal.linkedin && <LPContactItem icon="in" text={personal.linkedin} />}
        </div>
      </header>

      {/* ── Corps ────────────────────────────────────────────── */}
      <div style={{ padding: '28px 48px 40px' }}>

        {/* Objectif professionnel */}
        {summary && (
          <LPSection title="Objectif professionnel" color={BLUE}>
            <div style={{ background: BLUE_BG, borderLeft: `3px solid ${BLUE}`, padding: '10px 14px', borderRadius: '0 6px 6px 0' }}>
              <p style={{ fontSize: '12px', color: '#374151', lineHeight: '1.8', margin: 0, fontStyle: 'italic' }}>{summary}</p>
            </div>
          </LPSection>
        )}

        {/* Formation */}
        {hasEducation && (
          <LPSection title="Formation" color={BLUE}>
            {education.filter(e => e.degree || e.school).map(e => (
              <div key={e.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '10px' }}>
                <div style={{ fontSize: '10px', color: BLUE_DARK, fontWeight: '600', whiteSpace: 'nowrap', minWidth: '90px', paddingTop: '2px' }}>
                  {e.startDate}{e.startDate && e.endDate ? ' – ' : ''}{e.endDate}
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: '#111827' }}>{e.degree}</div>
                  <div style={{ fontSize: '11px', color: '#6b7280', marginTop: '1px' }}>{e.school}</div>
                </div>
              </div>
            ))}
          </LPSection>
        )}

        {/* Stages & Expériences */}
        {hasExperience && (
          <LPSection title="Stages & Expériences" color={BLUE}>
            {experience.filter(e => e.position || e.company).map(e => (
              <div key={e.id} style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: '#111827' }}>{e.position}</div>
                    <div style={{ fontSize: '11px', color: BLUE, fontWeight: '600', marginTop: '1px' }}>{e.company}</div>
                  </div>
                  <div style={{ fontSize: '10px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '10px' }}>
                    {e.startDate}{e.startDate && (e.endDate || e.current) ? ' – ' : ''}{e.current ? 'Présent' : e.endDate}
                  </div>
                </div>
                {e.description && (
                  <ul style={{ margin: '5px 0 0 14px', padding: 0 }}>
                    {e.description.split('\n').filter(l => l.trim()).map((line, i) => (
                      <li key={i} style={{ fontSize: '11px', color: '#6b7280', lineHeight: '1.65', marginBottom: '2px' }}>{line.trim()}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </LPSection>
        )}

        {/* Compétences + Langues sur deux colonnes */}
        <div style={{ display: 'flex', gap: '32px' }}>
          <div style={{ flex: 1 }}>
            {skills.length > 0 && (
              <LPSection title="Compétences" color={BLUE}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {skills.map(s => (
                    <span key={s} style={{ fontSize: '11px', padding: '3px 10px', background: BLUE_LIGHT, color: BLUE_DARK, borderRadius: '100px', fontWeight: '500' }}>
                      {s}
                    </span>
                  ))}
                </div>
              </LPSection>
            )}
          </div>
          <div style={{ flex: 1 }}>
            {hasLanguages && (
              <LPSection title="Langues" color={BLUE}>
                {languages.filter(l => l.language).map(l => (
                  <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#111827' }}>{l.language}</span>
                    <span style={{ fontSize: '10px', color: '#6b7280' }}>{l.level}</span>
                  </div>
                ))}
              </LPSection>
            )}
          </div>
        </div>

        {/* Certifications & Diplômes */}
        {hasCerts && (
          <LPSection title="Certifications & Diplômes" color={BLUE}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ background: BLUE_BG, border: `1px solid ${BLUE_LIGHT}`, borderRadius: '8px', padding: '6px 12px' }}>
                  <div style={{ fontSize: '11px', fontWeight: '600', color: '#111827' }}>{c.name}</div>
                  {(c.organization || c.date) && (
                    <div style={{ fontSize: '9px', color: '#9ca3af', marginTop: '1px' }}>
                      {c.organization}{c.organization && c.date ? ' · ' : ''}{c.date}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </LPSection>
        )}

        {/* Centres d'intérêt */}
        {hasProjects && (
          <LPSection title="Centres d'intérêt" color={BLUE}>
            {projects.filter(p => p.name).map(p => (
              <div key={p.id} style={{ marginBottom: '6px', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <span style={{ color: BLUE, fontSize: '10px', marginTop: '3px', flexShrink: 0 }}>▸</span>
                <div>
                  <span style={{ fontSize: '12px', fontWeight: '600', color: '#111827' }}>{p.name}</span>
                  {p.description && (
                    <span style={{ fontSize: '11px', color: '#6b7280', marginLeft: '4px' }}>— {p.description}</span>
                  )}
                </div>
              </div>
            ))}
          </LPSection>
        )}
      </div>
    </div>
  )
}

/* ── Sous-composants ─────────────────────────────────────────────────────── */

function LPContactItem({ icon, text }) {
  return (
    <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', gap: '4px' }}>
      <span style={{ opacity: 0.7 }}>{icon}</span> {text}
    </span>
  )
}

function LPSection({ title, children, color }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
        <div style={{ width: '3px', height: '16px', background: color, borderRadius: '2px', flexShrink: 0 }} />
        <div style={{ fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }} />
      </div>
      {children}
    </div>
  )
}
