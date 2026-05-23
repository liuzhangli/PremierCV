/* ─── Template "CV Parcoursup" ───────────────────────────────────────────────
   Cible : lycéens en Terminale.
   Design : sérieux, académique. Bandeau en-tête bleu foncé (#185FA5),
   une colonne, séparateurs bleus entre les sections.
   794 px de large (A4).
─────────────────────────────────────────────────────────────────────────── */

const BLUE       = '#185FA5'
const BLUE_LIGHT = '#e8f0fb'
const BLUE_MID   = '#3b7fcf'

export default function ParcoursupTemplate({ cvData }) {
  const { personal, summary, experience, education, skills, languages } = cvData

  const fullName = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  // Utilise l'établissement de la première entrée de formation si disponible
  const mainSchool = education.find(e => e.school)?.school || personal.city || ''

  const contactParts = [personal.email, personal.phone, personal.city].filter(Boolean)

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasLanguages  = languages.some(l => l.language)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', background: '#fff', boxSizing: 'border-box' }}>

      {/* ── Bandeau en-tête bleu ────────────────────────────────── */}
      <header style={{ background: BLUE, padding: '32px 48px 28px' }}>
        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: '28px', fontWeight: '800', color: '#fff', letterSpacing: '-0.3px', lineHeight: '1.15' }}>
          {fullName}
        </div>
        {personal.title && (
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.85)', marginTop: '6px', fontWeight: '500' }}>
            {personal.title}
          </div>
        )}
        {mainSchool && (
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.65)', marginTop: '3px' }}>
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
              <span key={i} style={{ fontSize: '11px', color: '#374151', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ color: BLUE_MID }}>◆</span> {c}
              </span>
            ))}
            {personal.linkedin && (
              <span style={{ fontSize: '11px', color: '#374151', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ color: BLUE_MID }}>◆</span> {personal.linkedin}
              </span>
            )}
          </div>
        )}

        {/* Projet de formation — section signature Parcoursup */}
        {summary && (
          <PCSection title="Projet de formation" highlight>
            <p style={{ fontSize: '12px', lineHeight: '1.8', color: '#1f2937', fontStyle: 'italic' }}>
              {summary}
            </p>
          </PCSection>
        )}

        {/* Formation */}
        {hasEducation && (
          <PCSection title="Formation">
            {education.filter(e => e.degree || e.school).map(e => (
              <div key={e.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '10px' }}>
                <div style={{ flexShrink: 0, fontSize: '10px', color: BLUE_MID, fontWeight: '600', whiteSpace: 'nowrap', paddingTop: '1px', minWidth: '90px' }}>
                  {e.startDate}{e.startDate && e.endDate ? ' – ' : ''}{e.endDate}
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: '#111827' }}>{e.degree}</div>
                  <div style={{ fontSize: '11px', color: '#4b5563', marginTop: '1px' }}>{e.school}</div>
                </div>
              </div>
            ))}
          </PCSection>
        )}

        {/* Stages & Expériences */}
        {hasExperience && (
          <PCSection title="Stages & Expériences">
            {experience.filter(e => e.position || e.company).map(e => (
              <div key={e.id} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: '#111827' }}>{e.position}</div>
                    <div style={{ fontSize: '11px', color: BLUE_MID, fontWeight: '600', marginTop: '1px' }}>{e.company}</div>
                  </div>
                  <div style={{ fontSize: '10px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '12px', marginTop: '1px' }}>
                    {e.startDate}{e.startDate && (e.endDate || e.current) ? ' – ' : ''}{e.current ? 'Présent' : e.endDate}
                  </div>
                </div>
                {e.description && (
                  <ul style={{ margin: '5px 0 0 14px', padding: 0 }}>
                    {e.description.split('\n').filter(l => l.trim()).map((line, i) => (
                      <li key={i} style={{ fontSize: '11px', color: '#4b5563', lineHeight: '1.65', marginBottom: '2px' }}>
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
          <PCSection title="Compétences & Langues">
            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
              {skills.length > 0 && (
                <div>
                  <div style={{ fontSize: '10px', fontWeight: '700', color: BLUE_MID, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Compétences</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {skills.map(s => (
                      <span key={s} style={{ fontSize: '11px', padding: '3px 10px', background: BLUE_LIGHT, color: BLUE, borderRadius: '100px', fontWeight: '500' }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {hasLanguages && (
                <div>
                  <div style={{ fontSize: '10px', fontWeight: '700', color: BLUE_MID, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Langues</div>
                  {languages.filter(l => l.language).map(l => (
                    <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ fontSize: '12px', fontWeight: '600', color: '#111827' }}>{l.language}</span>
                      <span style={{ fontSize: '10px', color: '#6b7280' }}>— {l.level}</span>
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

/* ── Section avec séparateur bleu ──────────────────────────────────────────── */
function PCSection({ title, children, highlight }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      {/* Titre de section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={{ width: '4px', height: '18px', background: highlight ? '#185FA5' : '#3b7fcf', borderRadius: '2px', flexShrink: 0 }} />
        <div style={{
          fontSize: '10px',
          fontWeight: '800',
          textTransform: 'uppercase',
          letterSpacing: '1.5px',
          color: highlight ? '#185FA5' : '#374151',
        }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '1px', background: highlight ? '#185FA5' : '#e5e7eb' }} />
      </div>
      {/* Contenu — léger fond coloré pour "Projet de formation" */}
      {highlight ? (
        <div style={{ background: '#e8f0fb', borderLeft: '3px solid #185FA5', padding: '12px 16px', borderRadius: '0 6px 6px 0' }}>
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  )
}
