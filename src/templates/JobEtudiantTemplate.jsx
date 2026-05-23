/* ─── Template "CV Job Étudiant" ─────────────────────────────────────────────
   Cible : étudiants cherchant un job d'appoint (restauration, retail…).
   Design : moderne et chaleureux. Accent teal (#1D9E75), deux colonnes,
   pastille "DISPONIBLE" très visible en en-tête.
   794 px de large (A4).
─────────────────────────────────────────────────────────────────────────── */

const TEAL       = '#1D9E75'
const TEAL_DARK  = '#157a5a'
const TEAL_LIGHT = '#ecfdf5'
const TEAL_BG    = '#f0fdf8'   // fond de la colonne gauche

export default function JobEtudiantTemplate({ cvData }) {
  const { personal, summary, experience, education, skills, languages, certifications } = cvData

  const firstName  = personal.firstName || 'Prénom'
  const lastName   = personal.lastName  || 'Nom'
  const initials   = [personal.firstName?.[0], personal.lastName?.[0]].filter(Boolean).join('').toUpperCase() || 'JD'
  const formation  = education.find(e => e.degree)?.degree || personal.title || ''

  const hasExperience = experience.some(e => e.position || e.company)
  const hasLanguages  = languages.some(l => l.language)
  const hasCerts      = certifications.some(c => c.name)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', background: '#fff', boxSizing: 'border-box' }}>

      {/* ── En-tête : avatar + nom + pastille DISPONIBLE ────────── */}
      <header style={{ padding: '28px 36px 24px', background: '#fff', borderBottom: `3px solid ${TEAL}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
        {/* Identité */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Avatar */}
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: TEAL, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: '800', color: '#fff', flexShrink: 0 }}>
            {initials}
          </div>
          <div>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: '22px', fontWeight: '800', color: '#0f172a', lineHeight: '1.15' }}>
              {firstName} <span style={{ color: TEAL }}>{lastName}</span>
            </div>
            {formation && (
              <div style={{ fontSize: '11px', color: '#64748b', marginTop: '3px', fontWeight: '500' }}>
                {formation}
              </div>
            )}
            <div style={{ display: 'flex', gap: '10px', marginTop: '5px', flexWrap: 'wrap' }}>
              {personal.city  && <ContactChip icon="⊙" text={personal.city} />}
              {personal.phone && <ContactChip icon="☎" text={personal.phone} />}
              {personal.email && <ContactChip icon="✉" text={personal.email} />}
            </div>
          </div>
        </div>

        {/* Pastille DISPONIBLE */}
        <div style={{ flexShrink: 0, textAlign: 'center' }}>
          <div style={{
            background: TEAL,
            color: '#fff',
            padding: '10px 20px',
            borderRadius: '100px',
            fontSize: '12px',
            fontWeight: '800',
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
            boxShadow: `0 4px 14px ${TEAL}55`,
          }}>
            ✓ Disponible
          </div>
          {personal.linkedin && (
            <div style={{ fontSize: '9px', color: '#64748b', marginTop: '6px', maxWidth: '140px' }}>
              {personal.linkedin}
            </div>
          )}
        </div>
      </header>

      {/* ── Corps deux colonnes ──────────────────────────────────── */}
      <div style={{ display: 'flex', minHeight: '1000px' }}>

        {/* Colonne gauche – fond teal clair */}
        <div style={{ width: '260px', flexShrink: 0, background: TEAL_BG, padding: '24px 20px', borderRight: `1px solid ${TEAL}25` }}>

          {/* Disponibilités */}
          <JESection title="Disponibilités">
            {summary ? (
              <p style={{ fontSize: '11px', color: '#374151', lineHeight: '1.7' }}>{summary}</p>
            ) : (
              <p style={{ fontSize: '11px', color: '#9ca3af', fontStyle: 'italic' }}>
                Week-ends, vacances scolaires…
              </p>
            )}
          </JESection>

          {/* Compétences */}
          {skills.length > 0 && (
            <JESection title="Compétences">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {skills.map(s => (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: TEAL, flexShrink: 0 }} />
                    <span style={{ fontSize: '11px', color: '#1f2937', fontWeight: '500' }}>{s}</span>
                  </div>
                ))}
              </div>
            </JESection>
          )}

          {/* Langues */}
          {hasLanguages && (
            <JESection title="Langues">
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: '#111827' }}>{l.language}</span>
                  <span style={{ fontSize: '9px', background: TEAL_LIGHT, color: TEAL_DARK, padding: '2px 7px', borderRadius: '100px', fontWeight: '700' }}>
                    {l.level}
                  </span>
                </div>
              ))}
            </JESection>
          )}

          {/* Certifications */}
          {hasCerts && (
            <JESection title="Certifications">
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '7px' }}>
                  <div style={{ fontSize: '11px', fontWeight: '600', color: '#111827' }}>{c.name}</div>
                  {c.organization && <div style={{ fontSize: '10px', color: '#6b7280' }}>{c.organization}</div>}
                  {c.date && <div style={{ fontSize: '9px', color: TEAL_DARK }}>{c.date}</div>}
                </div>
              ))}
            </JESection>
          )}
        </div>

        {/* Colonne droite – Expériences */}
        <div style={{ flex: 1, padding: '24px 28px' }}>
          <div style={{ fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: TEAL, marginBottom: '14px' }}>
            Expériences
          </div>

          {hasExperience ? (
            experience.filter(e => e.position || e.company).map((e, idx) => (
              <div key={e.id} style={{ marginBottom: '16px', paddingBottom: '16px', borderBottom: idx < experience.filter(x => x.position || x.company).length - 1 ? `1px solid ${TEAL}20` : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: '#0f172a' }}>{e.position}</div>
                    <div style={{ fontSize: '11px', color: TEAL, fontWeight: '600', marginTop: '1px' }}>{e.company}</div>
                  </div>
                  <div style={{ fontSize: '10px', color: '#94a3b8', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
                    {e.startDate}{e.startDate && (e.endDate || e.current) ? ' – ' : ''}{e.current ? 'Présent' : e.endDate}
                  </div>
                </div>
                {e.description && (
                  <ul style={{ margin: '5px 0 0 14px', padding: 0 }}>
                    {e.description.split('\n').filter(l => l.trim()).map((line, i) => (
                      <li key={i} style={{ fontSize: '11px', color: '#475569', lineHeight: '1.6', marginBottom: '2px' }}>
                        {line.trim()}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))
          ) : (
            <p style={{ fontSize: '12px', color: '#cbd5e1', fontStyle: 'italic' }}>
              Ajoutez vos expériences dans le formulaire
            </p>
          )}

          {/* Formation dans la colonne droite en bas */}
          {education.some(e => e.degree || e.school) && (
            <div style={{ marginTop: '20px' }}>
              <div style={{ fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: TEAL, marginBottom: '12px' }}>
                Formation
              </div>
              {education.filter(e => e.degree || e.school).map(e => (
                <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: '#0f172a' }}>{e.degree}</div>
                    <div style={{ fontSize: '10px', color: '#64748b' }}>{e.school}</div>
                  </div>
                  <div style={{ fontSize: '10px', color: '#94a3b8', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                    {e.startDate}{e.startDate && e.endDate ? '–' : ''}{e.endDate}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Sous-composants ─────────────────────────────────────────────────────── */

function ContactChip({ icon, text }) {
  return (
    <span style={{ fontSize: '10px', color: '#475569', display: 'flex', alignItems: 'center', gap: '3px' }}>
      <span style={{ color: TEAL }}>{icon}</span> {text}
    </span>
  )
}

function JESection({ title, children }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ fontSize: '9px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: TEAL_DARK, marginBottom: '10px', paddingBottom: '4px', borderBottom: `2px solid ${TEAL}` }}>
        {title}
      </div>
      {children}
    </div>
  )
}
