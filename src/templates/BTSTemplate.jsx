/* ─── Template "CV BTS" ───────────────────────────────────────────────────────
   Cible : étudiants en BTS cherchant une alternance, un stage ou un premier poste.
   Design : pro et structuré. Sidebar foncée ~28%, colonne blanche ~72%.
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
─────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'

export default function BTSTemplate({ cvData, accentColor, fontScale = 1 }) {
  const { personal, summary, experience, education, skills, languages, certifications, projects } = cvData
  const { base, dark, bright, light } = derivePalette(accentColor || '#1A3B6E')
  const fs = n => n * fontScale

  const fullName = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const initials = [personal.firstName?.[0], personal.lastName?.[0]].filter(Boolean).join('').toUpperCase() || 'CV'

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(p => p.name)
  const hasLanguages  = languages.some(l => l.language)
  const hasCerts      = certifications.some(c => c.name)

  const techSkills = skills.slice(0, 7)
  const softSkills = skills.slice(7)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', display: 'flex', background: '#fff' }}>

      {/* ── Sidebar ───────────────────────────────────────────── */}
      <div style={{ width: '222px', minHeight: '1123px', background: base, padding: '32px 18px', flexShrink: 0, color: '#fff', boxSizing: 'border-box' }}>

        {/* Avatar */}
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: dark, border: '3px solid rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: fs(22) + 'px', fontWeight: '800', color: '#fff', marginBottom: '12px' }}>
          {initials}
        </div>

        <div style={{ fontSize: fs(14) + 'px', fontWeight: '800', lineHeight: '1.3', marginBottom: '3px' }}>{fullName}</div>
        {personal.title && (
          <div style={{ fontSize: fs(9) + 'px', color: 'rgba(255,255,255,0.6)', fontWeight: '500', marginBottom: '16px', lineHeight: '1.4' }}>
            {personal.title}
          </div>
        )}

        <BTSSBar />

        <BTSSideSection title="Contact" fs={fs}>
          {personal.email    && <BTSContactRow icon="✉"  text={personal.email}    fs={fs} />}
          {personal.phone    && <BTSContactRow icon="☎"  text={personal.phone}    fs={fs} />}
          {personal.city     && <BTSContactRow icon="⊙"  text={personal.city}     fs={fs} />}
          {personal.linkedin && <BTSContactRow icon="in" text={personal.linkedin} fs={fs} />}
        </BTSSideSection>

        {techSkills.length > 0 && (
          <>
            <BTSSBar />
            <BTSSideSection title="Compétences techniques" fs={fs}>
              {techSkills.map(s => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255,255,255,0.45)', flexShrink: 0 }} />
                  <span style={{ fontSize: fs(10) + 'px', color: 'rgba(255,255,255,0.85)' }}>{s}</span>
                </div>
              ))}
            </BTSSideSection>
          </>
        )}

        {hasLanguages && (
          <>
            <BTSSBar />
            <BTSSideSection title="Langues" fs={fs}>
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                  <span style={{ fontSize: fs(10) + 'px', fontWeight: '500' }}>{l.language}</span>
                  <span style={{ fontSize: fs(9) + 'px', background: 'rgba(255,255,255,0.12)', padding: '2px 6px', borderRadius: '100px', color: 'rgba(255,255,255,0.65)' }}>{l.level}</span>
                </div>
              ))}
            </BTSSideSection>
          </>
        )}

        {hasCerts && (
          <>
            <BTSSBar />
            <BTSSideSection title="Certifications" fs={fs}>
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '6px' }}>
                  <div style={{ fontSize: fs(10) + 'px', fontWeight: '600' }}>{c.name}</div>
                  {c.date && <div style={{ fontSize: fs(9) + 'px', color: 'rgba(255,255,255,0.45)', marginTop: '1px' }}>{c.date}</div>}
                </div>
              ))}
            </BTSSideSection>
          </>
        )}

        {softSkills.length > 0 && (
          <>
            <BTSSBar />
            <BTSSideSection title="Qualités" fs={fs}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                {softSkills.map(s => (
                  <span key={s} style={{ fontSize: fs(9) + 'px', background: 'rgba(255,255,255,0.1)', padding: '2px 7px', borderRadius: '100px', color: '#fff' }}>{s}</span>
                ))}
              </div>
            </BTSSideSection>
          </>
        )}
      </div>

      {/* ── Colonne principale ────────────────────────────────── */}
      <div style={{ flex: 1, padding: '32px 28px', minWidth: 0 }}>

        {summary && (
          <BTSMainSection title="Profil" base={base} light={light} fs={fs}>
            <p style={{ fontSize: fs(12) + 'px', color: '#4b5563', lineHeight: '1.75' }}>{summary}</p>
          </BTSMainSection>
        )}

        {hasEducation && (
          <BTSMainSection title="Formation" base={base} light={light} fs={fs}>
            {education.filter(e => e.degree || e.school).map(e => (
              <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div>
                  <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#1f2937' }}>{e.degree}</div>
                  <div style={{ fontSize: fs(11) + 'px', color: bright, fontWeight: '600', marginTop: '1px' }}>{e.school}</div>
                </div>
                <div style={{ fontSize: fs(10) + 'px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '10px', marginTop: '2px' }}>
                  {e.startDate}{e.startDate && e.endDate ? ' – ' : ''}{e.endDate}
                </div>
              </div>
            ))}
          </BTSMainSection>
        )}

        {hasExperience && (
          <BTSMainSection title="Expériences & Stages" base={base} light={light} fs={fs}>
            {experience.filter(e => e.position || e.company).map(e => (
              <div key={e.id} style={{ marginBottom: '14px', paddingBottom: '14px', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#1f2937' }}>{e.position}</div>
                    <div style={{ fontSize: fs(11) + 'px', color: bright, fontWeight: '600', marginTop: '1px' }}>{e.company}</div>
                  </div>
                  <div style={{ fontSize: fs(10) + 'px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
                    {e.startDate}{e.startDate && (e.endDate || e.current) ? ' – ' : ''}{e.current ? 'Présent' : e.endDate}
                  </div>
                </div>
                {e.description && (
                  <ul style={{ margin: '6px 0 0 14px', padding: 0 }}>
                    {e.description.split('\n').filter(l => l.trim()).map((line, i) => (
                      <li key={i} style={{ fontSize: fs(11) + 'px', color: '#6b7280', lineHeight: '1.65', marginBottom: '2px' }}>{line.trim()}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </BTSMainSection>
        )}

        {hasProjects && (
          <BTSMainSection title="Projets scolaires" base={base} light={light} fs={fs}>
            {projects.filter(p => p.name).map(p => (
              <div key={p.id} style={{ marginBottom: '10px' }}>
                <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#1f2937' }}>{p.name}</div>
                {p.description && (
                  <div style={{ fontSize: fs(11) + 'px', color: '#6b7280', lineHeight: '1.65', marginTop: '3px' }}>{p.description}</div>
                )}
                {p.link && <div style={{ fontSize: fs(10) + 'px', color: bright, marginTop: '2px' }}>{p.link}</div>}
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

function BTSSideSection({ title, children, fs }) {
  return (
    <div style={{ marginBottom: '10px' }}>
      <div style={{ fontSize: fs(8) + 'px', fontWeight: '800', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.38)', marginBottom: '7px' }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function BTSContactRow({ icon, text, fs }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', marginBottom: '5px' }}>
      <span style={{ fontSize: fs(9) + 'px', color: 'rgba(255,255,255,0.45)', flexShrink: 0, marginTop: '1px' }}>{icon}</span>
      <span style={{ fontSize: fs(9) + 'px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.4', wordBreak: 'break-all' }}>{text}</span>
    </div>
  )
}

function BTSMainSection({ title, children, base, light, fs }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={{ fontSize: fs(10) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.2px', color: base }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '2px', background: light, borderRadius: '1px' }} />
      </div>
      {children}
    </div>
  )
}
