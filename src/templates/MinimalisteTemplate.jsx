/* ─── Minimaliste template ───────────────────────────────────────────────────
   Single-column, clean typographic layout with thin dividers.
   Accent colour used for the main header divider + section labels.
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
──────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'

export default function MinimalisteTemplate({ cvData, accentColor, fontScale = 1 }) {
  const { personal, summary, experience, education, skills, projects, certifications, languages } = cvData
  const { base, light } = derivePalette(accentColor || '#334155')
  const fs = n => n * fontScale

  const fullName     = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const contactParts = [personal.city, personal.email, personal.phone, personal.linkedin].filter(Boolean)

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(e => e.name)
  const hasCerts      = certifications.some(e => e.name)
  const hasLanguages  = languages.some(e => e.language)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', background: '#fff', padding: '52px 56px', boxSizing: 'border-box', color: '#1e293b' }}>

      {/* ── Header ───────────────────────────────────────────────── */}
      <header style={{ marginBottom: '28px' }}>
        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: fs(34) + 'px', fontWeight: '800', letterSpacing: '-1px', color: '#0f172a', lineHeight: '1.1' }}>
          {fullName}
        </div>
        {personal.title && (
          <div style={{ fontSize: fs(14) + 'px', color: '#475569', fontWeight: '500', marginTop: '6px' }}>
            {personal.title}
          </div>
        )}
        {contactParts.length > 0 && (
          <div style={{ fontSize: fs(11) + 'px', color: '#64748b', marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '0 14px' }}>
            {contactParts.map((part, i) => (
              <span key={i}>{part}</span>
            ))}
          </div>
        )}
      </header>

      {/* ── Accent divider ────────────────────────────────────────── */}
      <div style={{ height: '3px', background: base, marginBottom: '28px', borderRadius: '2px' }} />

      {/* ── Summary ───────────────────────────────────────────────── */}
      {summary && (
        <MinSection title="Résumé" base={base} light={light} fs={fs}>
          <p style={{ fontSize: fs(12) + 'px', lineHeight: '1.75', color: '#334155' }}>{summary}</p>
        </MinSection>
      )}

      {/* ── Experience ────────────────────────────────────────────── */}
      {hasExperience && (
        <MinSection title="Expérience professionnelle" base={base} light={light} fs={fs}>
          {experience.filter(e => e.position || e.company).map(e => (
            <div key={e.id} style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#0f172a' }}>{e.position}</div>
                <div style={{ fontSize: fs(10) + 'px', color: '#94a3b8', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                  {e.startDate}{e.startDate && (e.endDate || e.current) ? ' – ' : ''}{e.current ? 'Présent' : e.endDate}
                </div>
              </div>
              <div style={{ fontSize: fs(11) + 'px', color: '#475569', fontWeight: '600', marginTop: '1px' }}>{e.company}</div>
              {e.description && (
                <ul style={{ margin: '5px 0 0 14px', padding: 0 }}>
                  {e.description.split('\n').filter(l => l.trim()).map((line, i) => (
                    <li key={i} style={{ fontSize: fs(11) + 'px', color: '#475569', lineHeight: '1.65', marginBottom: '2px' }}>
                      {line.trim()}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </MinSection>
      )}

      {/* ── Education ─────────────────────────────────────────────── */}
      {hasEducation && (
        <MinSection title="Formation" base={base} light={light} fs={fs}>
          {education.filter(e => e.degree || e.school).map(e => (
            <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div>
                <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#0f172a' }}>{e.degree}</div>
                <div style={{ fontSize: fs(11) + 'px', color: '#475569', marginTop: '1px' }}>{e.school}</div>
              </div>
              <div style={{ fontSize: fs(10) + 'px', color: '#94a3b8', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
                {e.startDate}{e.startDate && e.endDate ? ' – ' : ''}{e.endDate}
              </div>
            </div>
          ))}
        </MinSection>
      )}

      {/* ── Skills ────────────────────────────────────────────────── */}
      {skills.length > 0 && (
        <MinSection title="Compétences" base={base} light={light} fs={fs}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {skills.map(s => (
              <span key={s} style={{ fontSize: fs(11) + 'px', padding: '3px 10px', border: `1px solid ${light}`, background: light + '80', borderRadius: '100px', color: '#334155' }}>
                {s}
              </span>
            ))}
          </div>
        </MinSection>
      )}

      {/* ── Projects ──────────────────────────────────────────────── */}
      {hasProjects && (
        <MinSection title="Projets" base={base} light={light} fs={fs}>
          {projects.filter(p => p.name).map(p => (
            <div key={p.id} style={{ marginBottom: '10px' }}>
              <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#0f172a' }}>{p.name}</div>
              {p.description && (
                <div style={{ fontSize: fs(11) + 'px', color: '#475569', lineHeight: '1.6', marginTop: '2px' }}>{p.description}</div>
              )}
              {p.link && (
                <div style={{ fontSize: fs(10) + 'px', color: '#475569', marginTop: '2px' }}>{p.link}</div>
              )}
            </div>
          ))}
        </MinSection>
      )}

      {/* ── Languages & Certifications ─────────────────────────────── */}
      {(hasLanguages || hasCerts) && (
        <MinSection
          title={hasLanguages && hasCerts ? 'Langues & Certifications' : hasLanguages ? 'Langues' : 'Certifications'}
          base={base} light={light} fs={fs}
        >
          <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
            {hasLanguages && (
              <div style={{ minWidth: '160px' }}>
                {hasCerts && <div style={{ fontSize: fs(9) + 'px', fontWeight: '700', letterSpacing: '1.2px', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '8px' }}>Langues</div>}
                {languages.filter(l => l.language).map(l => (
                  <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                    <span style={{ fontSize: fs(12) + 'px', color: '#0f172a', fontWeight: '500' }}>{l.language}</span>
                    <span style={{ fontSize: fs(10) + 'px', color: '#64748b' }}>— {l.level}</span>
                  </div>
                ))}
              </div>
            )}
            {hasCerts && (
              <div style={{ flex: 1 }}>
                {hasLanguages && <div style={{ fontSize: fs(9) + 'px', fontWeight: '700', letterSpacing: '1.2px', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '8px' }}>Certifications</div>}
                {certifications.filter(c => c.name).map(c => (
                  <div key={c.id} style={{ marginBottom: '6px' }}>
                    <span style={{ fontSize: fs(12) + 'px', color: '#0f172a', fontWeight: '500' }}>{c.name}</span>
                    {(c.organization || c.date) && (
                      <span style={{ fontSize: fs(10) + 'px', color: '#64748b', marginLeft: '6px' }}>
                        {c.organization}{c.organization && c.date ? ', ' : ''}{c.date}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </MinSection>
      )}
    </div>
  )
}

/* ── Sub-component ─────────────────────────────────────────────────────────── */
function MinSection({ title, children, base, light, fs }) {
  return (
    <div style={{ marginBottom: '22px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
        <div style={{ fontSize: fs(9) + 'px', fontWeight: '700', letterSpacing: '1.8px', textTransform: 'uppercase', color: base, whiteSpace: 'nowrap' }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '1px', background: light }} />
      </div>
      {children}
    </div>
  )
}
