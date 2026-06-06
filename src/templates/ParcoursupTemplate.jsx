/* ─── Template "CV Parcoursup" ───────────────────────────────────────────────
   Cible : lycéens en Terminale.
   Design : sérieux, académique. Bandeau en-tête coloré, une colonne.
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
─────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'

export default function ParcoursupTemplate({ cvData, accentColor, fontScale = 1 }) {
  const { personal, summary, experience, education, skills, languages } = cvData
  const { base, mid, light } = derivePalette(accentColor || '#185FA5')
  const fs = n => n * fontScale

  const fullName  = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const mainSchool = education.find(e => e.school)?.school || personal.city || ''
  const contactParts = [personal.email, personal.phone, personal.city].filter(Boolean)

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasLanguages  = languages.some(l => l.language)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', background: '#fff', boxSizing: 'border-box' }}>

      {/* ── Bandeau en-tête ────────────────────────────────────────── */}
      <header style={{ background: base, padding: '32px 48px 28px' }}>
        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: fs(28) + 'px', fontWeight: '800', color: '#fff', letterSpacing: '-0.3px', lineHeight: '1.15' }}>
          {fullName}
        </div>
        {personal.title && (
          <div style={{ fontSize: fs(12) + 'px', color: 'rgba(255,255,255,0.85)', marginTop: '6px', fontWeight: '500' }}>
            {personal.title}
          </div>
        )}
        {mainSchool && (
          <div style={{ fontSize: fs(11) + 'px', color: 'rgba(255,255,255,0.65)', marginTop: '3px' }}>
            {mainSchool}
          </div>
        )}
      </header>

      {/* ── Corps ────────────────────────────────────────────────── */}
      <div style={{ padding: '28px 48px 40px' }}>

        {/* Coordonnées */}
        {contactParts.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 18px', marginBottom: '22px' }}>
            {contactParts.map((c, i) => (
              <span key={i} style={{ fontSize: fs(11) + 'px', color: '#374151', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ color: mid }}>◆</span> {c}
              </span>
            ))}
            {personal.linkedin && (
              <span style={{ fontSize: fs(11) + 'px', color: '#374151', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ color: mid }}>◆</span> {personal.linkedin}
              </span>
            )}
          </div>
        )}

        {/* Projet de formation */}
        {summary && (
          <PCSection title="Projet de formation" highlight base={base} mid={mid} light={light} fs={fs}>
            <p style={{ fontSize: fs(12) + 'px', lineHeight: '1.8', color: '#1f2937', fontStyle: 'italic' }}>
              {summary}
            </p>
          </PCSection>
        )}

        {/* Formation */}
        {hasEducation && (
          <PCSection title="Formation" base={base} mid={mid} light={light} fs={fs}>
            {education.filter(e => e.degree || e.school).map(e => (
              <div key={e.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '10px' }}>
                <div style={{ flexShrink: 0, fontSize: fs(10) + 'px', color: mid, fontWeight: '600', whiteSpace: 'nowrap', paddingTop: '1px', minWidth: '90px' }}>
                  {e.startDate}{e.startDate && e.endDate ? ' – ' : ''}{e.endDate}
                </div>
                <div>
                  <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#111827' }}>{e.degree}</div>
                  <div style={{ fontSize: fs(11) + 'px', color: '#4b5563', marginTop: '1px' }}>{e.school}</div>
                </div>
              </div>
            ))}
          </PCSection>
        )}

        {/* Stages & Expériences */}
        {hasExperience && (
          <PCSection title="Stages & Expériences" base={base} mid={mid} light={light} fs={fs}>
            {experience.filter(e => e.position || e.company).map(e => (
              <div key={e.id} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#111827' }}>{e.position}</div>
                    <div style={{ fontSize: fs(11) + 'px', color: mid, fontWeight: '600', marginTop: '1px' }}>{e.company}</div>
                  </div>
                  <div style={{ fontSize: fs(10) + 'px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '12px', marginTop: '1px' }}>
                    {e.startDate}{e.startDate && (e.endDate || e.current) ? ' – ' : ''}{e.current ? 'Présent' : e.endDate}
                  </div>
                </div>
                {e.description && (
                  <ul style={{ margin: '5px 0 0 14px', padding: 0 }}>
                    {e.description.split('\n').filter(l => l.trim()).map((line, i) => (
                      <li key={i} style={{ fontSize: fs(11) + 'px', color: '#4b5563', lineHeight: '1.65', marginBottom: '2px' }}>
                        {line.trim()}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </PCSection>
        )}

        {/* Compétences & Langues */}
        {(skills.length > 0 || hasLanguages) && (
          <PCSection title="Compétences & Langues" base={base} mid={mid} light={light} fs={fs}>
            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
              {skills.length > 0 && (
                <div>
                  <div style={{ fontSize: fs(10) + 'px', fontWeight: '700', color: mid, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Compétences</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {skills.map(s => (
                      <span key={s} style={{ fontSize: fs(11) + 'px', padding: '3px 10px', background: light, color: base, borderRadius: '100px', fontWeight: '500' }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {hasLanguages && (
                <div>
                  <div style={{ fontSize: fs(10) + 'px', fontWeight: '700', color: mid, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Langues</div>
                  {languages.filter(l => l.language).map(l => (
                    <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ fontSize: fs(12) + 'px', fontWeight: '600', color: '#111827' }}>{l.language}</span>
                      <span style={{ fontSize: fs(10) + 'px', color: '#6b7280' }}>— {l.level}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </PCSection>
        )}
      </div>
    </div>
  )
}

/* ── Section avec séparateur ───────────────────────────────────────────────── */
function PCSection({ title, children, highlight, base, mid, light, fs }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={{ width: '4px', height: '18px', background: highlight ? base : mid, borderRadius: '2px', flexShrink: 0 }} />
        <div style={{ fontSize: fs(10) + 'px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.5px', color: highlight ? base : '#374151' }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '1px', background: highlight ? base : '#e5e7eb' }} />
      </div>
      {highlight ? (
        <div style={{ background: light, borderLeft: `3px solid ${base}`, padding: '12px 16px', borderRadius: '0 6px 6px 0' }}>
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  )
}
