/* ─── Template "CV STMG" ──────────────────────────────────────────────────────
   Cible : élèves/étudiants en filière STMG (gestion, commerce, communication).
   Design : moderne, sérieux, business. Bandeau dégradé navy, deux colonnes.
   794 px de large (A4).
─────────────────────────────────────────────────────────────────────────── */

const CORP       = '#1C4E80'
const CORP_DARK  = '#13375A'
const CORP_LIGHT = '#E3EDF7'
const CORP_MID   = '#2E6FAF'

export default function STMGTemplate({ cvData }) {
  const { personal, summary, experience, education, skills, languages, certifications, projects } = cvData

  const fullName  = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const initials  = [personal.firstName?.[0], personal.lastName?.[0]].filter(Boolean).join('').toUpperCase() || 'CV'

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(p => p.name)
  const hasLanguages  = languages.some(l => l.language)
  const hasCerts      = certifications.some(c => c.name)

  const contactParts = [
    personal.email    && { icon: '✉',  text: personal.email },
    personal.phone    && { icon: '☎',  text: personal.phone },
    personal.city     && { icon: '⊙',  text: personal.city },
    personal.linkedin && { icon: 'in', text: personal.linkedin },
  ].filter(Boolean)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', background: '#fff', boxSizing: 'border-box' }}>

      {/* ── Bandeau en-tête dégradé ──────────────────────────── */}
      <header style={{ background: `linear-gradient(135deg, ${CORP_DARK} 0%, ${CORP} 60%, ${CORP_MID} 100%)`, padding: '34px 48px 26px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            {/* Avatar avec coins arrondis style corporate */}
            <div style={{ width: '62px', height: '62px', borderRadius: '12px', background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: '800', color: '#fff', flexShrink: 0 }}>
              {initials}
            </div>
            <div>
              <div style={{ fontSize: '26px', fontWeight: '800', color: '#fff', lineHeight: '1.15', letterSpacing: '-0.3px' }}>{fullName}</div>
              {personal.title && (
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.8)', marginTop: '4px', fontWeight: '500' }}>{personal.title}</div>
              )}
            </div>
          </div>

          {/* Contact à droite */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-end' }}>
            {contactParts.map((c, i) => (
              <span key={i} style={{ fontSize: '10px', color: 'rgba(255,255,255,0.85)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ opacity: 0.6 }}>{c.icon}</span> {c.text}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Deux lignes d'accent */}
      <div style={{ height: '4px', background: CORP_MID }} />
      <div style={{ height: '2px', background: CORP_LIGHT }} />

      {/* ── Corps deux colonnes ──────────────────────────────── */}
      <div style={{ display: 'flex', padding: '26px 48px 40px', gap: '36px' }}>

        {/* Colonne principale */}
        <div style={{ flex: 2 }}>

          {/* Profil */}
          {summary && (
            <STMGSection title="Profil">
              <p style={{ fontSize: '12px', color: '#374151', lineHeight: '1.75', margin: 0 }}>{summary}</p>
            </STMGSection>
          )}

          {/* Formation */}
          {hasEducation && (
            <STMGSection title="Formation">
              {education.filter(e => e.degree || e.school).map(e => (
                <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: '#1f2937' }}>{e.degree}</div>
                    <div style={{ fontSize: '11px', color: CORP_MID, fontWeight: '600', marginTop: '1px' }}>{e.school}</div>
                  </div>
                  <div style={{ fontSize: '10px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '10px', marginTop: '2px' }}>
                    {e.startDate}{e.startDate && e.endDate ? ' – ' : ''}{e.endDate}
                  </div>
                </div>
              ))}
            </STMGSection>
          )}

          {/* Expériences */}
          {hasExperience && (
            <STMGSection title="Expériences">
              {experience.filter(e => e.position || e.company).map(e => (
                <div key={e.id} style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #f3f4f6' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: '700', color: '#1f2937' }}>{e.position}</div>
                      <div style={{ fontSize: '11px', color: CORP_MID, fontWeight: '600', marginTop: '1px' }}>{e.company}</div>
                    </div>
                    <div style={{ fontSize: '10px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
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
            </STMGSection>
          )}

          {/* Projets */}
          {hasProjects && (
            <STMGSection title="Projets & Activités">
              {projects.filter(p => p.name).map(p => (
                <div key={p.id} style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: '#1f2937' }}>{p.name}</div>
                  {p.description && (
                    <div style={{ fontSize: '11px', color: '#6b7280', lineHeight: '1.65', marginTop: '3px' }}>{p.description}</div>
                  )}
                  {p.link && <div style={{ fontSize: '10px', color: CORP_MID, marginTop: '2px' }}>{p.link}</div>}
                </div>
              ))}
            </STMGSection>
          )}
        </div>

        {/* Colonne latérale */}
        <div style={{ flex: 1 }}>

          {/* Compétences */}
          {skills.length > 0 && (
            <STMGSection title="Compétences">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {skills.map(s => (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: CORP, flexShrink: 0 }} />
                    <span style={{ fontSize: '11px', color: '#374151' }}>{s}</span>
                  </div>
                ))}
              </div>
            </STMGSection>
          )}

          {/* Langues */}
          {hasLanguages && (
            <STMGSection title="Langues">
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: '#111827' }}>{l.language}</span>
                  <span style={{ fontSize: '9px', background: CORP_LIGHT, color: CORP, padding: '2px 7px', borderRadius: '100px', fontWeight: '600' }}>{l.level}</span>
                </div>
              ))}
            </STMGSection>
          )}

          {/* Certifications */}
          {hasCerts && (
            <STMGSection title="Certifications">
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '7px' }}>
                  <div style={{ fontSize: '11px', fontWeight: '600', color: '#111827' }}>{c.name}</div>
                  {c.organization && <div style={{ fontSize: '9px', color: '#6b7280' }}>{c.organization}</div>}
                  {c.date && <div style={{ fontSize: '9px', color: CORP_MID }}>{c.date}</div>}
                </div>
              ))}
            </STMGSection>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Section ─────────────────────────────────────────────────────────────── */

function STMGSection({ title, children }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.2px', color: CORP, marginBottom: '10px', paddingBottom: '5px', borderBottom: `2px solid ${CORP_LIGHT}` }}>
        {title}
      </div>
      {children}
    </div>
  )
}
