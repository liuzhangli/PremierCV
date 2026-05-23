/* ─── Template "CV Premier Emploi" ──────────────────────────────────────────
   Cible : jeunes diplômés cherchant leur premier CDI.
   Design : pro et structuré. Barre latérale violette (#534AB7) ~30%,
   partie principale blanche ~70%. Deux colonnes asymétriques.
   794 px de large (A4).
─────────────────────────────────────────────────────────────────────────── */

const VIOLET       = '#534AB7'
const VIOLET_DARK  = '#3d3589'
const VIOLET_LIGHT = '#ede9fe'
const VIOLET_MID   = '#7c73d0'

export default function PremierEmploiTemplate({ cvData }) {
  const { personal, summary, experience, education, skills, projects, certifications, languages } = cvData

  const fullName = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const initials = [personal.firstName?.[0], personal.lastName?.[0]].filter(Boolean).join('').toUpperCase() || 'CV'

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(p => p.name)
  const hasLanguages  = languages.some(l => l.language)
  const hasCerts      = certifications.some(c => c.name)

  // Sépare les 6 premiers skills (compétences tech) du reste (soft skills)
  const techSkills = skills.slice(0, 6)
  const softSkills = skills.slice(6)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', display: 'flex', background: '#fff' }}>

      {/* ── Sidebar violette ─────────────────────────────────────── */}
      <div style={{ width: '234px', minHeight: '1123px', background: VIOLET, padding: '36px 20px', flexShrink: 0, color: '#fff', boxSizing: 'border-box' }}>

        {/* Avatar */}
        <div style={{ width: '68px', height: '68px', borderRadius: '50%', background: VIOLET_DARK, border: '3px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: '800', color: '#fff', marginBottom: '14px' }}>
          {initials}
        </div>

        {/* Nom + titre dans la sidebar */}
        <div style={{ fontSize: '16px', fontWeight: '800', lineHeight: '1.25', marginBottom: '3px' }}>
          {fullName}
        </div>
        {personal.title && (
          <div style={{ fontSize: '10px', color: VIOLET_LIGHT, fontWeight: '500', marginBottom: '18px', lineHeight: '1.4' }}>
            {personal.title}
          </div>
        )}

        <SBar />

        {/* Contact */}
        <PESideSection title="Contact">
          {personal.email    && <SideContactRow icon="✉"  text={personal.email} />}
          {personal.phone    && <SideContactRow icon="☎"  text={personal.phone} />}
          {personal.city     && <SideContactRow icon="⊙"  text={personal.city} />}
          {personal.linkedin && <SideContactRow icon="in" text={personal.linkedin} />}
        </PESideSection>

        {/* Compétences techniques */}
        {techSkills.length > 0 && (
          <>
            <SBar />
            <PESideSection title="Compétences">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {techSkills.map(s => (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: VIOLET_LIGHT, flexShrink: 0 }} />
                    <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.9)' }}>{s}</span>
                  </div>
                ))}
              </div>
            </PESideSection>
          </>
        )}

        {/* Certifications */}
        {hasCerts && (
          <>
            <SBar />
            <PESideSection title="Certifications">
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '7px' }}>
                  <div style={{ fontSize: '10px', fontWeight: '600' }}>{c.name}</div>
                  {c.date && <div style={{ fontSize: '9px', color: VIOLET_LIGHT, marginTop: '1px' }}>{c.date}</div>}
                </div>
              ))}
            </PESideSection>
          </>
        )}

        {/* Langues */}
        {hasLanguages && (
          <>
            <SBar />
            <PESideSection title="Langues">
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                  <span style={{ fontSize: '10px', fontWeight: '500' }}>{l.language}</span>
                  <span style={{ fontSize: '9px', background: 'rgba(255,255,255,0.15)', padding: '2px 7px', borderRadius: '100px', color: VIOLET_LIGHT }}>
                    {l.level}
                  </span>
                </div>
              ))}
            </PESideSection>
          </>
        )}

        {/* Soft Skills */}
        {softSkills.length > 0 && (
          <>
            <SBar />
            <PESideSection title="Soft Skills">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {softSkills.map(s => (
                  <span key={s} style={{ fontSize: '9px', background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '3px 8px', borderRadius: '100px' }}>
                    {s}
                  </span>
                ))}
              </div>
            </PESideSection>
          </>
        )}
      </div>

      {/* ── Colonne principale ────────────────────────────────────── */}
      <div style={{ flex: 1, padding: '36px 32px', minWidth: 0 }}>

        {/* Profil / Accroche */}
        {summary && (
          <PEMainSection title="Profil">
            <p style={{ fontSize: '12px', color: '#4b5563', lineHeight: '1.75' }}>{summary}</p>
          </PEMainSection>
        )}

        {/* Formation */}
        {hasEducation && (
          <PEMainSection title="Formation">
            {education.filter(e => e.degree || e.school).map(e => (
              <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: '#1f2937' }}>{e.degree}</div>
                  <div style={{ fontSize: '11px', color: VIOLET, fontWeight: '600', marginTop: '1px' }}>{e.school}</div>
                </div>
                <div style={{ fontSize: '10px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '10px', marginTop: '2px' }}>
                  {e.startDate}{e.startDate && e.endDate ? ' – ' : ''}{e.endDate}
                </div>
              </div>
            ))}
          </PEMainSection>
        )}

        {/* Expériences (stages & alternances mis en valeur) */}
        {hasExperience && (
          <PEMainSection title="Expériences">
            {experience.filter(e => e.position || e.company).map(e => (
              <div key={e.id} style={{ marginBottom: '14px', paddingBottom: '14px', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: '#1f2937' }}>{e.position}</div>
                    <div style={{ fontSize: '11px', color: VIOLET, fontWeight: '600', marginTop: '1px' }}>{e.company}</div>
                  </div>
                  <div style={{ fontSize: '10px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
                    {e.startDate}{e.startDate && (e.endDate || e.current) ? ' – ' : ''}{e.current ? 'Présent' : e.endDate}
                  </div>
                </div>
                {e.description && (
                  <ul style={{ margin: '6px 0 0 14px', padding: 0 }}>
                    {e.description.split('\n').filter(l => l.trim()).map((line, i) => (
                      <li key={i} style={{ fontSize: '11px', color: '#6b7280', lineHeight: '1.65', marginBottom: '2px' }}>
                        {line.trim()}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </PEMainSection>
        )}

        {/* Projets académiques — différenciateur clé */}
        {hasProjects && (
          <PEMainSection title="Projets académiques">
            {projects.filter(p => p.name).map(p => (
              <div key={p.id} style={{ marginBottom: '10px' }}>
                <div style={{ fontSize: '13px', fontWeight: '700', color: '#1f2937' }}>{p.name}</div>
                {p.description && (
                  <div style={{ fontSize: '11px', color: '#6b7280', lineHeight: '1.65', marginTop: '3px' }}>{p.description}</div>
                )}
                {p.link && <div style={{ fontSize: '10px', color: VIOLET, marginTop: '2px' }}>{p.link}</div>}
              </div>
            ))}
          </PEMainSection>
        )}
      </div>
    </div>
  )
}

/* ── Sous-composants ─────────────────────────────────────────────────────── */

function SBar() {
  return <div style={{ height: '1px', background: 'rgba(255,255,255,0.12)', margin: '14px 0' }} />
}

function PESideSection({ title, children }) {
  return (
    <div style={{ marginBottom: '12px' }}>
      <div style={{ fontSize: '8px', fontWeight: '800', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginBottom: '8px' }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function SideContactRow({ icon, text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '7px', marginBottom: '6px' }}>
      <span style={{ fontSize: '10px', color: VIOLET_LIGHT, flexShrink: 0, marginTop: '1px' }}>{icon}</span>
      <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.4', wordBreak: 'break-all' }}>{text}</span>
    </div>
  )
}

function PEMainSection({ title, children }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={{ fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1.2px', color: VIOLET }}>
          {title}
        </div>
        <div style={{ flex: 1, height: '2px', background: VIOLET_LIGHT, borderRadius: '1px' }} />
      </div>
      {children}
    </div>
  )
}
