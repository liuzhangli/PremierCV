/* ─── Template "CV Lycée Pro" ─────────────────────────────────────────────────
   Cible : élèves en lycée professionnel cherchant un stage ou une alternance.
   Design : clair, simple, rassurant. Bandeau coloré, colonne unique.
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
─────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'

export default function LyceeProTemplate({ cvData, accentColor, fontScale = 1 }) {
  const { personal, summary, experience, education, skills, languages, certifications, projects } = cvData
  const { base, dark, light, pale } = derivePalette(accentColor || '#2272AF')
  const fs = n => n * fontScale

  const fullName = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const initials = [personal.firstName?.[0], personal.lastName?.[0]].filter(Boolean).join('').toUpperCase() || 'CV'

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasLanguages  = languages.some(l => l.language)
  const hasCerts      = certifications.some(c => c.name)
  const hasProjects   = projects.some(p => p.name)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', background: '#fff', boxSizing: 'border-box' }}>

      {/* ── En-tête ────────────────────────────────────────────── */}
      <header style={{ background: base, padding: '30px 48px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: fs(20) + 'px', fontWeight: '800', color: '#fff', flexShrink: 0 }}>
            {initials}
          </div>
          <div>
            <div style={{ fontSize: fs(24) + 'px', fontWeight: '800', color: '#fff', lineHeight: '1.2' }}>{fullName}</div>
            {personal.title && <div style={{ fontSize: fs(11) + 'px', color: 'rgba(255,255,255,0.85)', marginTop: '4px', fontWeight: '500' }}>{personal.title}</div>}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 22px', marginTop: '14px' }}>
          {personal.email    && <LPContactItem icon="✉"  text={personal.email}    fs={fs} />}
          {personal.phone    && <LPContactItem icon="☎"  text={personal.phone}    fs={fs} />}
          {personal.city     && <LPContactItem icon="⊙"  text={personal.city}     fs={fs} />}
          {personal.linkedin && <LPContactItem icon="in" text={personal.linkedin} fs={fs} />}
        </div>
      </header>

      {/* ── Corps ──────────────────────────────────────────────── */}
      <div style={{ padding: '28px 48px 40px' }}>

        {summary && (
          <LPSection title="Objectif professionnel" base={base} fs={fs}>
            <div style={{ background: pale, borderLeft: `3px solid ${base}`, padding: '10px 14px', borderRadius: '0 6px 6px 0' }}>
              <p style={{ fontSize: fs(12) + 'px', color: '#374151', lineHeight: '1.8', margin: 0, fontStyle: 'italic' }}>{summary}</p>
            </div>
          </LPSection>
        )}

        {hasEducation && (
          <LPSection title="Formation" base={base} fs={fs}>
            {education.filter(e => e.degree || e.school).map(e => (
              <div key={e.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '10px' }}>
                <div style={{ fontSize: fs(10) + 'px', color: dark, fontWeight: '600', whiteSpace: 'nowrap', minWidth: '90px', paddingTop: '2px' }}>
                  {e.startDate}{e.startDate && e.endDate ? ' – ' : ''}{e.endDate}
                </div>
                <div>
                  <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#111827' }}>{e.degree}</div>
                  <div style={{ fontSize: fs(11) + 'px', color: '#6b7280', marginTop: '1px' }}>{e.school}</div>
                </div>
              </div>
            ))}
          </LPSection>
        )}

        {hasExperience && (
          <LPSection title="Stages & Expériences" base={base} fs={fs}>
            {experience.filter(e => e.position || e.company).map(e => (
              <div key={e.id} style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#111827' }}>{e.position}</div>
                    <div style={{ fontSize: fs(11) + 'px', color: base, fontWeight: '600', marginTop: '1px' }}>{e.company}</div>
                  </div>
                  <div style={{ fontSize: fs(10) + 'px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '10px' }}>
                    {e.startDate}{e.startDate && (e.endDate || e.current) ? ' – ' : ''}{e.current ? 'Présent' : e.endDate}
                  </div>
                </div>
                {e.description && (
                  <ul style={{ margin: '5px 0 0 14px', padding: 0 }}>
                    {e.description.split('\n').filter(l => l.trim()).map((line, i) => (
                      <li key={i} style={{ fontSize: fs(11) + 'px', color: '#6b7280', lineHeight: '1.65', marginBottom: '2px' }}>{line.trim()}</li>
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
              <LPSection title="Compétences" base={base} fs={fs}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {skills.map(s => (
                    <span key={s} style={{ fontSize: fs(11) + 'px', padding: '3px 10px', background: light, color: dark, borderRadius: '100px', fontWeight: '500' }}>
                      {s}
                    </span>
                  ))}
                </div>
              </LPSection>
            )}
          </div>
          <div style={{ flex: 1 }}>
            {hasLanguages && (
              <LPSection title="Langues" base={base} fs={fs}>
                {languages.filter(l => l.language).map(l => (
                  <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span style={{ fontSize: fs(12) + 'px', fontWeight: '600', color: '#111827' }}>{l.language}</span>
                    <span style={{ fontSize: fs(10) + 'px', color: '#6b7280' }}>{l.level}</span>
                  </div>
                ))}
              </LPSection>
            )}
          </div>
        </div>

        {hasCerts && (
          <LPSection title="Certifications & Diplômes" base={base} fs={fs}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ background: pale, border: `1px solid ${light}`, borderRadius: '8px', padding: '6px 12px' }}>
                  <div style={{ fontSize: fs(11) + 'px', fontWeight: '600', color: '#111827' }}>{c.name}</div>
                  {(c.organization || c.date) && (
                    <div style={{ fontSize: fs(9) + 'px', color: '#9ca3af', marginTop: '1px' }}>
                      {c.organization}{c.organization && c.date ? ' · ' : ''}{c.date}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </LPSection>
        )}

        {hasProjects && (
          <LPSection title="Centres d'intérêt" base={base} fs={fs}>
            {projects.filter(p => p.name).map(p => (
              <div key={p.id} style={{ marginBottom: '6px', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <span style={{ color: base, fontSize: fs(10) + 'px', marginTop: '3px', flexShrink: 0 }}>▸</span>
                <div>
                  <span style={{ fontSize: fs(12) + 'px', fontWeight: '600', color: '#111827' }}>{p.name}</span>
                  {p.description && (
                    <span style={{ fontSize: fs(11) + 'px', color: '#6b7280', marginLeft: '4px' }}>— {p.description}</span>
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
function LPContactItem({ icon, text, fs }) {
  return (
    <span style={{ fontSize: fs(10) + 'px', color: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', gap: '4px' }}>
      <span style={{ opacity: 0.7 }}>{icon}</span> {text}
    </span>
  )
}

function LPSection({ title, children, base, fs }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
        <div style={{ width: '3px', height: '16px', background: base, borderRadius: '2px', flexShrink: 0 }} />
        <div style={{ fontSize: fs(10) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: base }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }} />
      </div>
      {children}
    </div>
  )
}
