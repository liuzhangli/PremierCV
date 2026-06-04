/* ─── AlternanceTemplate ───────────────────────────────────────────────────────
   Modèle dédié aux étudiants en recherche d'alternance.
   Met en avant : objectif professionnel, formation en cours, compétences, stages.
   Style : sidebar vert forêt, header dégradé, deux colonnes.
─────────────────────────────────────────────────────────────────────────── */

const GREEN      = '#1A6B47'
const GREEN_DARK = '#0F4A31'
const GREEN_MID  = '#2A8A5E'
const GREEN_LIGHT = '#EBF7F0'
const GREEN_PALE  = '#F4FBF7'
const GRAY_TEXT   = '#374151'
const GRAY_LIGHT  = '#6B7280'

/* ─────────────────────────────────────────────────────────────────────────── */
export default function AlternanceTemplate({ cvData }) {
  const p  = cvData.personal   || {}
  const xp = cvData.experience || []
  const ed = cvData.education  || []
  const sk = cvData.skills     || []
  const pr = cvData.projects   || []
  const ce = cvData.certifications || []
  const la = cvData.languages  || []

  const fullName = [p.firstName, p.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const title    = p.title || 'En recherche d\'alternance'

  return (
    <div style={{ width: '794px', fontFamily: "'Inter', 'Arial', sans-serif", background: '#fff', color: GRAY_TEXT }}>

      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <div style={{ background: `linear-gradient(135deg, ${GREEN_DARK} 0%, ${GREEN} 60%, ${GREEN_MID} 100%)`, padding: '28px 32px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '24px' }}>

          {/* Identité */}
          <div style={{ flex: 1 }}>
            <h1 style={{ margin: 0, fontSize: '26px', fontWeight: 800, color: '#fff', letterSpacing: '-0.5px', lineHeight: 1.15 }}>
              {fullName}
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.85)', letterSpacing: '0.3px' }}>
              {title}
            </p>
          </div>

          {/* Badge alternance */}
          <div style={{
            flexShrink: 0,
            background: 'rgba(255,255,255,0.15)',
            border: '1px solid rgba(255,255,255,0.3)',
            borderRadius: '10px',
            padding: '8px 14px',
            textAlign: 'center',
          }}>
            <p style={{ margin: 0, fontSize: '9px', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '1px' }}>Contrat recherché</p>
            <p style={{ margin: '3px 0 0', fontSize: '13px', fontWeight: 800, color: '#fff' }}>Alternance</p>
          </div>
        </div>

        {/* Contact */}
        <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {p.email && <ContactChip icon="✉" value={p.email} />}
          {p.phone && <ContactChip icon="☎" value={p.phone} />}
          {p.city  && <ContactChip icon="⊙" value={p.city}  />}
          {p.linkedin && <ContactChip icon="in" value={p.linkedin} />}
        </div>
      </div>

      {/* ── Objectif professionnel (full-width) ──────────────────────────── */}
      {cvData.summary && (
        <div style={{ background: GREEN_LIGHT, borderLeft: `4px solid ${GREEN_MID}`, padding: '14px 32px' }}>
          <p style={{ margin: 0, fontSize: '9px', fontWeight: 700, color: GREEN_MID, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '5px' }}>
            Projet professionnel
          </p>
          <p style={{ margin: 0, fontSize: '11.5px', color: GRAY_TEXT, lineHeight: 1.6 }}>
            {cvData.summary}
          </p>
        </div>
      )}

      {/* ── CORPS : deux colonnes ─────────────────────────────────────────── */}
      <div style={{ display: 'flex', minHeight: '600px' }}>

        {/* ── Colonne gauche ─────────────────────────── */}
        <div style={{ width: '230px', flexShrink: 0, background: GREEN_PALE, borderRight: `1px solid ${GREEN_LIGHT}`, padding: '22px 18px' }}>

          {/* Compétences */}
          {sk.length > 0 && (
            <SideSection title="Compétences" color={GREEN} borderColor={GREEN_MID}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginTop: '10px' }}>
                {sk.map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: GREEN_MID, flexShrink: 0 }} />
                    <span style={{ fontSize: '11px', color: GRAY_TEXT }}>{s}</span>
                  </div>
                ))}
              </div>
            </SideSection>
          )}

          {/* Langues */}
          {la.filter(l => l.language).length > 0 && (
            <SideSection title="Langues" color={GREEN} borderColor={GREEN_MID}>
              <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {la.filter(l => l.language).map((l, i) => (
                  <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 600, color: GRAY_TEXT }}>{l.language}</span>
                      <span style={{ fontSize: '10px', color: GRAY_LIGHT }}>{l.level}</span>
                    </div>
                    <div style={{ height: '3px', background: GREEN_LIGHT, borderRadius: '2px' }}>
                      <div style={{ height: '100%', borderRadius: '2px', background: GREEN_MID, width: langWidth(l.level) }} />
                    </div>
                  </div>
                ))}
              </div>
            </SideSection>
          )}

          {/* Certifications */}
          {ce.filter(c => c.name).length > 0 && (
            <SideSection title="Certifications" color={GREEN} borderColor={GREEN_MID}>
              <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {ce.filter(c => c.name).map((c, i) => (
                  <div key={i} style={{ padding: '7px 9px', background: GREEN_LIGHT, borderRadius: '6px' }}>
                    <p style={{ margin: 0, fontSize: '10.5px', fontWeight: 700, color: GREEN }}>{c.name}</p>
                    {c.organization && <p style={{ margin: '2px 0 0', fontSize: '9.5px', color: GRAY_LIGHT }}>{c.organization}{c.date ? ` · ${c.date}` : ''}</p>}
                  </div>
                ))}
              </div>
            </SideSection>
          )}

          {/* Qualités / soft skills (issues des projets si vide, sinon placeholder) */}
          <SideSection title="Qualités" color={GREEN} borderColor={GREEN_MID}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '10px' }}>
              {['Autonomie', 'Rigueur', 'Esprit d\'équipe', 'Curiosité', 'Adaptabilité'].map((q, i) => (
                <span key={i} style={{
                  fontSize: '9.5px', fontWeight: 600,
                  color: GREEN, background: GREEN_LIGHT,
                  padding: '3px 8px', borderRadius: '20px',
                  border: `1px solid ${GREEN_MID}30`,
                }}>
                  {q}
                </span>
              ))}
            </div>
          </SideSection>

        </div>

        {/* ── Colonne droite ──────────────────────────── */}
        <div style={{ flex: 1, padding: '22px 24px 22px 22px' }}>

          {/* Formation */}
          {ed.filter(e => e.degree || e.school).length > 0 && (
            <MainSection title="Formation" color={GREEN} lineColor={GREEN_MID}>
              {ed.filter(e => e.degree || e.school).map((e, i) => (
                <div key={i} style={{ marginBottom: '14px', paddingLeft: '14px', borderLeft: `2px solid ${GREEN_LIGHT}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                    <p style={{ margin: 0, fontSize: '12px', fontWeight: 700, color: GRAY_TEXT }}>{e.degree}</p>
                    {(e.startDate || e.endDate) && (
                      <span style={{ fontSize: '10px', color: GREEN_MID, fontWeight: 600, flexShrink: 0, background: GREEN_LIGHT, padding: '1px 7px', borderRadius: '10px' }}>
                        {e.startDate}{e.endDate ? ` – ${e.endDate}` : ''}
                      </span>
                    )}
                  </div>
                  {e.school && <p style={{ margin: '3px 0 0', fontSize: '10.5px', color: GRAY_LIGHT }}>{e.school}</p>}
                </div>
              ))}
            </MainSection>
          )}

          {/* Expériences & Stages */}
          {xp.filter(e => e.position || e.company).length > 0 && (
            <MainSection title="Expériences & Stages" color={GREEN} lineColor={GREEN_MID}>
              {xp.filter(e => e.position || e.company).map((e, i) => (
                <div key={i} style={{ marginBottom: '16px', paddingLeft: '14px', borderLeft: `2px solid ${GREEN_LIGHT}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                    <p style={{ margin: 0, fontSize: '12px', fontWeight: 700, color: GRAY_TEXT }}>{e.position}</p>
                    <span style={{ fontSize: '10px', color: GREEN_MID, fontWeight: 600, flexShrink: 0, background: GREEN_LIGHT, padding: '1px 7px', borderRadius: '10px' }}>
                      {e.startDate}{e.current ? ' – Présent' : e.endDate ? ` – ${e.endDate}` : ''}
                    </span>
                  </div>
                  {e.company && <p style={{ margin: '3px 0 0', fontSize: '10.5px', color: GRAY_LIGHT, fontWeight: 600 }}>{e.company}</p>}
                  {e.description && (
                    <ul style={{ margin: '6px 0 0', padding: '0 0 0 14px' }}>
                      {e.description.split('\n').filter(Boolean).map((line, j) => (
                        <li key={j} style={{ fontSize: '10.5px', color: GRAY_TEXT, lineHeight: 1.55, marginBottom: '2px' }}>{line}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </MainSection>
          )}

          {/* Projets / Réalisations */}
          {pr.filter(p => p.name).length > 0 && (
            <MainSection title="Projets & Réalisations" color={GREEN} lineColor={GREEN_MID}>
              {pr.filter(p => p.name).map((p, i) => (
                <div key={i} style={{ marginBottom: '12px', padding: '10px 12px', background: GREEN_PALE, borderRadius: '8px', border: `1px solid ${GREEN_LIGHT}` }}>
                  <p style={{ margin: 0, fontSize: '11.5px', fontWeight: 700, color: GREEN }}>{p.name}</p>
                  {p.description && <p style={{ margin: '4px 0 0', fontSize: '10.5px', color: GRAY_TEXT, lineHeight: 1.5 }}>{p.description}</p>}
                  {p.link && <p style={{ margin: '4px 0 0', fontSize: '9.5px', color: GREEN_MID }}>{p.link}</p>}
                </div>
              ))}
            </MainSection>
          )}

        </div>
      </div>
    </div>
  )
}

/* ── Sous-composants ─────────────────────────────────────────────────────── */
function ContactChip({ icon, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,0.15)', borderRadius: '6px', padding: '4px 9px' }}>
      <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>{icon}</span>
      <span style={{ fontSize: '10px', color: '#fff' }}>{value}</span>
    </div>
  )
}

function SideSection({ title, color, borderColor, children }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
        <div style={{ width: '3px', height: '14px', background: borderColor, borderRadius: '2px', flexShrink: 0 }} />
        <p style={{ margin: 0, fontSize: '10px', fontWeight: 800, color, textTransform: 'uppercase', letterSpacing: '0.8px' }}>{title}</p>
      </div>
      {children}
    </div>
  )
}

function MainSection({ title, color, lineColor, children }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <p style={{ margin: 0, fontSize: '11px', fontWeight: 800, color, textTransform: 'uppercase', letterSpacing: '0.8px' }}>{title}</p>
        <div style={{ flex: 1, height: '1.5px', background: lineColor, opacity: 0.25 }} />
      </div>
      {children}
    </div>
  )
}

function langWidth(level) {
  const map = { 'Natif': '100%', 'Courant': '85%', 'Avancé': '75%', 'Intermédiaire': '55%', 'Débutant': '30%', 'Notions': '20%' }
  return map[level] || '50%'
}
