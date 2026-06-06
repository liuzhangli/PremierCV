/* ─── Template "CV Job Étudiant" ─────────────────────────────────────────────
   Cible : étudiants cherchant un job d'appoint (restauration, retail…).
   Design : moderne et chaleureux. Deux colonnes, pastille "DISPONIBLE".
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
─────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'

export default function JobEtudiantTemplate({ cvData, accentColor, fontScale = 1 }) {
  const { personal, summary, experience, education, skills, languages, certifications } = cvData
  const { base, dark, light, pale } = derivePalette(accentColor || '#1D9E75')
  const fs = n => n * fontScale

  const firstName = personal.firstName || 'Prénom'
  const lastName  = personal.lastName  || 'Nom'
  const initials  = [personal.firstName?.[0], personal.lastName?.[0]].filter(Boolean).join('').toUpperCase() || 'JD'
  const formation = education.find(e => e.degree)?.degree || personal.title || ''

  const hasExperience = experience.some(e => e.position || e.company)
  const hasLanguages  = languages.some(l => l.language)
  const hasCerts      = certifications.some(c => c.name)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', background: '#fff', boxSizing: 'border-box' }}>

      {/* ── En-tête ──────────────────────────────────────────────── */}
      <header style={{ padding: '28px 36px 24px', background: '#fff', borderBottom: `3px solid ${base}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: base, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: fs(22) + 'px', fontWeight: '800', color: '#fff', flexShrink: 0 }}>
            {initials}
          </div>
          <div>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: fs(22) + 'px', fontWeight: '800', color: '#0f172a', lineHeight: '1.15' }}>
              {firstName} <span style={{ color: base }}>{lastName}</span>
            </div>
            {formation && (
              <div style={{ fontSize: fs(11) + 'px', color: '#64748b', marginTop: '3px', fontWeight: '500' }}>
                {formation}
              </div>
            )}
            <div style={{ display: 'flex', gap: '10px', marginTop: '5px', flexWrap: 'wrap' }}>
              {personal.city  && <ContactChip icon="⊙" text={personal.city}  base={base} fs={fs} />}
              {personal.phone && <ContactChip icon="☎" text={personal.phone} base={base} fs={fs} />}
              {personal.email && <ContactChip icon="✉" text={personal.email} base={base} fs={fs} />}
            </div>
          </div>
        </div>

        {/* Pastille DISPONIBLE */}
        <div style={{ flexShrink: 0, textAlign: 'center' }}>
          <div style={{ background: base, color: '#fff', padding: '10px 20px', borderRadius: '100px', fontSize: fs(12) + 'px', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase', boxShadow: `0 4px 14px ${base}55` }}>
            ✓ Disponible
          </div>
          {personal.linkedin && (
            <div style={{ fontSize: fs(9) + 'px', color: '#64748b', marginTop: '6px', maxWidth: '140px' }}>
              {personal.linkedin}
            </div>
          )}
        </div>
      </header>

      {/* ── Corps deux colonnes ──────────────────────────────────── */}
      <div style={{ display: 'flex', minHeight: '1000px' }}>

        {/* Colonne gauche */}
        <div style={{ width: '260px', flexShrink: 0, background: pale, padding: '24px 20px', borderRight: `1px solid ${base}25` }}>

          <JESection title="Disponibilités" base={base} dark={dark} fs={fs}>
            {summary ? (
              <p style={{ fontSize: fs(11) + 'px', color: '#374151', lineHeight: '1.7' }}>{summary}</p>
            ) : (
              <p style={{ fontSize: fs(11) + 'px', color: '#9ca3af', fontStyle: 'italic' }}>
                Week-ends, vacances scolaires…
              </p>
            )}
          </JESection>

          {skills.length > 0 && (
            <JESection title="Compétences" base={base} dark={dark} fs={fs}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {skills.map(s => (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: base, flexShrink: 0 }} />
                    <span style={{ fontSize: fs(11) + 'px', color: '#1f2937', fontWeight: '500' }}>{s}</span>
                  </div>
                ))}
              </div>
            </JESection>
          )}

          {hasLanguages && (
            <JESection title="Langues" base={base} dark={dark} fs={fs}>
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: fs(11) + 'px', fontWeight: '600', color: '#111827' }}>{l.language}</span>
                  <span style={{ fontSize: fs(9) + 'px', background: light, color: dark, padding: '2px 7px', borderRadius: '100px', fontWeight: '700' }}>
                    {l.level}
                  </span>
                </div>
              ))}
            </JESection>
          )}

          {hasCerts && (
            <JESection title="Certifications" base={base} dark={dark} fs={fs}>
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '7px' }}>
                  <div style={{ fontSize: fs(11) + 'px', fontWeight: '600', color: '#111827' }}>{c.name}</div>
                  {c.organization && <div style={{ fontSize: fs(10) + 'px', color: '#6b7280' }}>{c.organization}</div>}
                  {c.date && <div style={{ fontSize: fs(9) + 'px', color: dark }}>{c.date}</div>}
                </div>
              ))}
            </JESection>
          )}
        </div>

        {/* Colonne droite */}
        <div style={{ flex: 1, padding: '24px 28px' }}>
          <div style={{ fontSize: fs(10) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: base, marginBottom: '14px' }}>
            Expériences
          </div>

          {hasExperience ? (
            experience.filter(e => e.position || e.company).map((e, idx) => (
              <div key={e.id} style={{ marginBottom: '16px', paddingBottom: '16px', borderBottom: idx < experience.filter(x => x.position || x.company).length - 1 ? `1px solid ${base}20` : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#0f172a' }}>{e.position}</div>
                    <div style={{ fontSize: fs(11) + 'px', color: base, fontWeight: '600', marginTop: '1px' }}>{e.company}</div>
                  </div>
                  <div style={{ fontSize: fs(10) + 'px', color: '#94a3b8', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
                    {e.startDate}{e.startDate && (e.endDate || e.current) ? ' – ' : ''}{e.current ? 'Présent' : e.endDate}
                  </div>
                </div>
                {e.description && (
                  <ul style={{ margin: '5px 0 0 14px', padding: 0 }}>
                    {e.description.split('\n').filter(l => l.trim()).map((line, i) => (
                      <li key={i} style={{ fontSize: fs(11) + 'px', color: '#475569', lineHeight: '1.6', marginBottom: '2px' }}>
                        {line.trim()}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))
          ) : (
            <p style={{ fontSize: fs(12) + 'px', color: '#cbd5e1', fontStyle: 'italic' }}>
              Ajoutez vos expériences dans le formulaire
            </p>
          )}

          {education.some(e => e.degree || e.school) && (
            <div style={{ marginTop: '20px' }}>
              <div style={{ fontSize: fs(10) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: base, marginBottom: '12px' }}>
                Formation
              </div>
              {education.filter(e => e.degree || e.school).map(e => (
                <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <div>
                    <div style={{ fontSize: fs(12) + 'px', fontWeight: '600', color: '#0f172a' }}>{e.degree}</div>
                    <div style={{ fontSize: fs(10) + 'px', color: '#64748b' }}>{e.school}</div>
                  </div>
                  <div style={{ fontSize: fs(10) + 'px', color: '#94a3b8', whiteSpace: 'nowrap', marginLeft: '8px' }}>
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
function ContactChip({ icon, text, base, fs }) {
  return (
    <span style={{ fontSize: fs(10) + 'px', color: '#475569', display: 'flex', alignItems: 'center', gap: '3px' }}>
      <span style={{ color: base }}>{icon}</span> {text}
    </span>
  )
}

function JESection({ title, children, base, dark, fs }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ fontSize: fs(9) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: dark, marginBottom: '10px', paddingBottom: '4px', borderBottom: `2px solid ${base}` }}>
        {title}
      </div>
      {children}
    </div>
  )
}
