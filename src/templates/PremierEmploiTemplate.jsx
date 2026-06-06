/* ─── Template "CV Premier Emploi" ──────────────────────────────────────────
   Cible : jeunes diplômés cherchant leur premier CDI.
   Design : pro et structuré. Barre latérale colorée ~30%, colonne blanche ~70%.
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
─────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'

export default function PremierEmploiTemplate({ cvData, accentColor, fontScale = 1 }) {
  const { personal, summary, experience, education, skills, projects, certifications, languages } = cvData
  const { base, dark, mid, light } = derivePalette(accentColor || '#534AB7')
  const fs = n => n * fontScale

  const fullName = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const initials = [personal.firstName?.[0], personal.lastName?.[0]].filter(Boolean).join('').toUpperCase() || 'CV'

  const hasExperience = experience.some(e => e.position || e.company)
  const hasEducation  = education.some(e => e.degree || e.school)
  const hasProjects   = projects.some(p => p.name)
  const hasLanguages  = languages.some(l => l.language)
  const hasCerts      = certifications.some(c => c.name)

  const techSkills = skills.slice(0, 6)
  const softSkills = skills.slice(6)

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '794px', minHeight: '1123px', display: 'flex', background: '#fff' }}>

      {/* ── Sidebar ──────────────────────────────────────────────── */}
      <div style={{ width: '234px', minHeight: '1123px', background: base, padding: '36px 20px', flexShrink: 0, color: '#fff', boxSizing: 'border-box' }}>

        {/* Avatar */}
        <div style={{ width: '68px', height: '68px', borderRadius: '50%', background: dark, border: '3px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: fs(24) + 'px', fontWeight: '800', color: '#fff', marginBottom: '14px' }}>
          {initials}
        </div>

        <div style={{ fontSize: fs(16) + 'px', fontWeight: '800', lineHeight: '1.25', marginBottom: '3px' }}>
          {fullName}
        </div>
        {personal.title && (
          <div style={{ fontSize: fs(10) + 'px', color: light, fontWeight: '500', marginBottom: '18px', lineHeight: '1.4' }}>
            {personal.title}
          </div>
        )}

        <SBar />

        <PESideSection title="Contact" fs={fs}>
          {personal.email    && <SideContactRow icon="✉"  text={personal.email}    light={light} fs={fs} />}
          {personal.phone    && <SideContactRow icon="☎"  text={personal.phone}    light={light} fs={fs} />}
          {personal.city     && <SideContactRow icon="⊙"  text={personal.city}     light={light} fs={fs} />}
          {personal.linkedin && <SideContactRow icon="in" text={personal.linkedin} light={light} fs={fs} />}
        </PESideSection>

        {techSkills.length > 0 && (
          <>
            <SBar />
            <PESideSection title="Compétences" fs={fs}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {techSkills.map(s => (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: light, flexShrink: 0 }} />
                    <span style={{ fontSize: fs(10) + 'px', color: 'rgba(255,255,255,0.9)' }}>{s}</span>
                  </div>
                ))}
              </div>
            </PESideSection>
          </>
        )}

        {hasCerts && (
          <>
            <SBar />
            <PESideSection title="Certifications" fs={fs}>
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ marginBottom: '7px' }}>
                  <div style={{ fontSize: fs(10) + 'px', fontWeight: '600' }}>{c.name}</div>
                  {c.date && <div style={{ fontSize: fs(9) + 'px', color: light, marginTop: '1px' }}>{c.date}</div>}
                </div>
              ))}
            </PESideSection>
          </>
        )}

        {hasLanguages && (
          <>
            <SBar />
            <PESideSection title="Langues" fs={fs}>
              {languages.filter(l => l.language).map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                  <span style={{ fontSize: fs(10) + 'px', fontWeight: '500' }}>{l.language}</span>
                  <span style={{ fontSize: fs(9) + 'px', background: 'rgba(255,255,255,0.15)', padding: '2px 7px', borderRadius: '100px', color: light }}>
                    {l.level}
                  </span>
                </div>
              ))}
            </PESideSection>
          </>
        )}

        {softSkills.length > 0 && (
          <>
            <SBar />
            <PESideSection title="Soft Skills" fs={fs}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {softSkills.map(s => (
                  <span key={s} style={{ fontSize: fs(9) + 'px', background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '3px 8px', borderRadius: '100px' }}>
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

        {summary && (
          <PEMainSection title="Profil" base={base} light={light} fs={fs}>
            <p style={{ fontSize: fs(12) + 'px', color: '#4b5563', lineHeight: '1.75' }}>{summary}</p>
          </PEMainSection>
        )}

        {hasEducation && (
          <PEMainSection title="Formation" base={base} light={light} fs={fs}>
            {education.filter(e => e.degree || e.school).map(e => (
              <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div>
                  <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#1f2937' }}>{e.degree}</div>
                  <div style={{ fontSize: fs(11) + 'px', color: base, fontWeight: '600', marginTop: '1px' }}>{e.school}</div>
                </div>
                <div style={{ fontSize: fs(10) + 'px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '10px', marginTop: '2px' }}>
                  {e.startDate}{e.startDate && e.endDate ? ' – ' : ''}{e.endDate}
                </div>
              </div>
            ))}
          </PEMainSection>
        )}

        {hasExperience && (
          <PEMainSection title="Expériences" base={base} light={light} fs={fs}>
            {experience.filter(e => e.position || e.company).map(e => (
              <div key={e.id} style={{ marginBottom: '14px', paddingBottom: '14px', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#1f2937' }}>{e.position}</div>
                    <div style={{ fontSize: fs(11) + 'px', color: base, fontWeight: '600', marginTop: '1px' }}>{e.company}</div>
                  </div>
                  <div style={{ fontSize: fs(10) + 'px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
                    {e.startDate}{e.startDate && (e.endDate || e.current) ? ' – ' : ''}{e.current ? 'Présent' : e.endDate}
                  </div>
                </div>
                {e.description && (
                  <ul style={{ margin: '6px 0 0 14px', padding: 0 }}>
                    {e.description.split('\n').filter(l => l.trim()).map((line, i) => (
                      <li key={i} style={{ fontSize: fs(11) + 'px', color: '#6b7280', lineHeight: '1.65', marginBottom: '2px' }}>
                        {line.trim()}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </PEMainSection>
        )}

        {hasProjects && (
          <PEMainSection title="Projets académiques" base={base} light={light} fs={fs}>
            {projects.filter(p => p.name).map(p => (
              <div key={p.id} style={{ marginBottom: '10px' }}>
                <div style={{ fontSize: fs(13) + 'px', fontWeight: '700', color: '#1f2937' }}>{p.name}</div>
                {p.description && (
                  <div style={{ fontSize: fs(11) + 'px', color: '#6b7280', lineHeight: '1.65', marginTop: '3px' }}>{p.description}</div>
                )}
                {p.link && <div style={{ fontSize: fs(10) + 'px', color: base, marginTop: '2px' }}>{p.link}</div>}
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

function PESideSection({ title, children, fs }) {
  return (
    <div style={{ marginBottom: '12px' }}>
      <div style={{ fontSize: fs(8) + 'px', fontWeight: '800', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginBottom: '8px' }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function SideContactRow({ icon, text, light, fs }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '7px', marginBottom: '6px' }}>
      <span style={{ fontSize: fs(10) + 'px', color: light, flexShrink: 0, marginTop: '1px' }}>{icon}</span>
      <span style={{ fontSize: fs(10) + 'px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.4', wordBreak: 'break-all' }}>{text}</span>
    </div>
  )
}

function PEMainSection({ title, children, base, light, fs }) {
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
