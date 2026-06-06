/* ─── Template "CV STMG" ──────────────────────────────────────────────────────
   Cible : élèves/étudiants en filière STMG (gestion, commerce, communication).
   Design : moderne, sérieux, business. Bandeau dégradé, deux colonnes.
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
─────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'

export default function STMGTemplate({ cvData, accentColor, fontScale = 1 }) {
  const { personal, summary, experience, education, skills, languages, certifications, projects } = cvData
  const { base, dark, mid, light } = derivePalette(accentColor || '#1C4E80')
  const fs = n => n * fontScale

  const fullName = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const initials = [personal.firstName?.[0], personal.lastName?.[0]].filter(Boolean).join('').toUpperCase() || 'CV'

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
      <header style={{ background: `linear-gradient(135deg, ${dark} 0%, ${base} 60%, ${mid} 100%)`, padding: '34px 48px 26px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <div style={{ width: '62px', height: '62px', borderRadius: '12px', background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: fs(22) + 'px', fontWeight: '800', color: '#fff', flexShrink: 0 }}>
              {initials}
            </div>
            <div>
              <div style={{ fontSize: fs(26) + 'px', fontWeight: '800', color: '#fff', lineHeight: '1.15', letterSpacing: '-0.3px' }}>{fullName}</div>
              {personal.title && (
                <div style={{ fontSize: fs(11) + 'px', color: 'rgba(255,255,255,0.8)', marginTop: '4px', fontWeight: '500' }}>{personal.title}</div>
              )}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-end' }}>
            {contactParts.map((c, i) => (
              <span key={i} style={{ fontSize: fs(10) + 'px', color: 'rgba(255,255,255,0.85)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ opacity: 0.6 }}>{c.icon}</span> {c.text}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Deux lignes d'accent */}
      <div style={{ height: '4px', background: mid }} />
      <div style={{ height: '2px', background: light }} />

      {/* ── Corps deux colonnes ──────────────────────────────── */}
      <div style={{ display: 'flex', padding: '26px 48px 40px', gap: '36px' }}>

        {/* Colonne principale */}
        <div style={{ flex: 2 }}>

          {summary && (
            <STMGSection title="Profil" base={base} light={light} fs={fs}>
              <p style={{ fontSize: fs(12) + 'px', color: '#374151', lineHeight: '1.75', margin: 0 }}>{summary}</p>
            </STMGSection>
          )}

          {hasEducation && (
            <STMGSection title="Formation" base={base} light={light} fs={fs}>
              {education.filter(e => e.degree || e.school).map(e => (
                <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <div>
                    <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#1f2937' }}>{e.degree}</div>
                    <div style={{ fontSize: fs(11) + 'px', color: mid, fontWeight: '600', marginTop: '1px' }}>{e.school}</div>
                  </div>
                  <div style={{ fontSize: fs(10) + 'px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '10px', marginTop: '2px' }}>
                    {e.startDate}{e.startDate && e.endDate ? ' – ' : ''}{e.endDate}
                  </div>
                </div>
              ))}
            </STMGSection>
          )}

          {hasExperience && (
            <STMGSection title="Expériences" base={base} light={light} fs={fs}>
              {experience.filter(e => e.position || e.company).map(e => (
                <div key={e.id} style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #f3f4f6' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#1f2937' }}>{e.position}</div>
                      <div style={{ fontSize: fs(11) + 'px', color: mid, fontWeight: '600', marginTop: '1px' }}>{e.company}</div>
                    </div>
                    <div style={{ fontSize: fs(10) + 'px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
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
            </STMGSection>
          )}

          {hasProjects && (
            <STMGSection title="Projets & Activités" base={base} light={light} fs={fs}>
              {projects.filter(p => p.name).map(p => (
                <div key={p.id} style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#1f2937' }}>{p.name}</div>
                  {p.description && (
                    <div style={{ fontSize: fs(11) + 'px', color: '#6b7280', lineHeight: '1.65', marginTop: '3px' }}>{p.description}</div>
                  )}
                  {p.link && <div style={{ fontSize: fs(10) + 'px', color: mid, marginTop: '2px' }}>{p.link}</div>}
                </div>
              ))}
            </STMGSection>
          )}
        </div>

        {/* Colonne latérale */}
        <div style={{ flex: 1 }}>

          {skills.length > 0 && (
            <STMGSection title="Compétences" base={base} light={light} fs={fs}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {skills.map(s => (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: base, flexShrink: 0 }} />
                    <span style={{ fontSize: fs(11) + 'px', color: '#374151' }}>{s}</span>
                  </div>
                ))}
              </div>
            </STMGSection>
          )}

          {hasLanguages && (
            <STMGSection title="Langues" base={base} light={light} fs={fs}>
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: fs(11) + 'px', fontWeight: '600', color: '#111827' }}>{l.language}</span>
                  <span style={{ fontSize: fs(9) + 'px', background: light, color: base, padding: '2px 7px', borderRadius: '100px', fontWeight: '600' }}>{l.level}</span>
                </div>
              ))}
            </STMGSection>
          )}

          {hasCerts && (
            <STMGSection title="Certifications" base={base} light={light} fs={fs}>
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '7px' }}>
                  <div style={{ fontSize: fs(11) + 'px', fontWeight: '600', color: '#111827' }}>{c.name}</div>
                  {c.organization && <div style={{ fontSize: fs(9) + 'px', color: '#6b7280' }}>{c.organization}</div>}
                  {c.date && <div style={{ fontSize: fs(9) + 'px', color: mid }}>{c.date}</div>}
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
function STMGSection({ title, children, base, light, fs }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ fontSize: fs(10) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.2px', color: base, marginBottom: '10px', paddingBottom: '5px', borderBottom: `2px solid ${light}` }}>
        {title}
      </div>
      {children}
    </div>
  )
}
