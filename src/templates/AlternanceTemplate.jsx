/* ─── AlternanceTemplate ───────────────────────────────────────────────────────
   Modèle dédié aux étudiants en recherche d'alternance.
   Met en avant : objectif professionnel, formation en cours, compétences, stages.
   Accepts: accentColor (hex) and fontScale (0.88 | 1.0 | 1.12).
─────────────────────────────────────────────────────────────────────────── */
import { derivePalette } from '../utils/cvColors'

const GRAY_TEXT  = '#374151'
const GRAY_LIGHT = '#6B7280'

export default function AlternanceTemplate({ cvData, accentColor, fontScale = 1 }) {
  const { base, dark, mid, light, pale } = derivePalette(accentColor || '#1A6B47')
  const fs = n => n * fontScale

  const p  = cvData.personal   || {}
  const xp = cvData.experience || []
  const ed = cvData.education  || []
  const sk = cvData.skills     || []
  const pr = cvData.projects   || []
  const ce = cvData.certifications || []
  const la = cvData.languages  || []

  const fullName = [p.firstName, p.lastName].filter(Boolean).join(' ') || 'Votre Nom'
  const title    = p.title || "En recherche d'alternance"

  return (
    <div style={{ width: '794px', fontFamily: "'Inter', 'Arial', sans-serif", background: '#fff', color: GRAY_TEXT }}>

      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <div style={{ background: `linear-gradient(135deg, ${dark} 0%, ${base} 60%, ${mid} 100%)`, padding: '28px 32px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '24px' }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ margin: 0, fontSize: fs(26) + 'px', fontWeight: 800, color: '#fff', letterSpacing: '-0.5px', lineHeight: 1.15 }}>
              {fullName}
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: fs(13) + 'px', fontWeight: 600, color: 'rgba(255,255,255,0.85)', letterSpacing: '0.3px' }}>
              {title}
            </p>
          </div>
          <div style={{ flexShrink: 0, background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '10px', padding: '8px 14px', textAlign: 'center' }}>
            <p style={{ margin: 0, fontSize: fs(9) + 'px', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '1px' }}>Contrat recherché</p>
            <p style={{ margin: '3px 0 0', fontSize: fs(13) + 'px', fontWeight: 800, color: '#fff' }}>Alternance</p>
          </div>
        </div>

        <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {p.email    && <ContactChip icon="✉"  value={p.email}    fs={fs} />}
          {p.phone    && <ContactChip icon="☎"  value={p.phone}    fs={fs} />}
          {p.city     && <ContactChip icon="⊙"  value={p.city}     fs={fs} />}
          {p.linkedin && <ContactChip icon="in" value={p.linkedin} fs={fs} />}
        </div>
      </div>

      {/* ── Objectif professionnel ─────────────────────────────────────────── */}
      {cvData.summary && (
        <div style={{ background: light, borderLeft: `4px solid ${mid}`, padding: '14px 32px' }}>
          <p style={{ margin: 0, fontSize: fs(9) + 'px', fontWeight: 700, color: mid, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '5px' }}>
            Projet professionnel
          </p>
          <p style={{ margin: 0, fontSize: fs(11.5) + 'px', color: GRAY_TEXT, lineHeight: 1.6 }}>
            {cvData.summary}
          </p>
        </div>
      )}

      {/* ── CORPS ─────────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', minHeight: '600px' }}>

        {/* ── Colonne gauche ─────────────────────────── */}
        <div style={{ width: '230px', flexShrink: 0, background: pale, borderRight: `1px solid ${light}`, padding: '22px 18px' }}>

          {sk.length > 0 && (
            <SideSection title="Compétences" base={base} mid={mid} fs={fs}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginTop: '10px' }}>
                {sk.map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: mid, flexShrink: 0 }} />
                    <span style={{ fontSize: fs(11) + 'px', color: GRAY_TEXT }}>{s}</span>
                  </div>
                ))}
              </div>
            </SideSection>
          )}

          {la.filter(l => l.language).length > 0 && (
            <SideSection title="Langues" base={base} mid={mid} fs={fs}>
              <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {la.filter(l => l.language).map((l, i) => (
                  <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                      <span style={{ fontSize: fs(11) + 'px', fontWeight: 600, color: GRAY_TEXT }}>{l.language}</span>
                      <span style={{ fontSize: fs(10) + 'px', color: GRAY_LIGHT }}>{l.level}</span>
                    </div>
                    <div style={{ height: '3px', background: light, borderRadius: '2px' }}>
                      <div style={{ height: '100%', borderRadius: '2px', background: mid, width: langWidth(l.level) }} />
                    </div>
                  </div>
                ))}
              </div>
            </SideSection>
          )}

          {ce.filter(c => c.name).length > 0 && (
            <SideSection title="Certifications" base={base} mid={mid} fs={fs}>
              <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {ce.filter(c => c.name).map((c, i) => (
                  <div key={i} style={{ padding: '7px 9px', background: light, borderRadius: '6px' }}>
                    <p style={{ margin: 0, fontSize: fs(10.5) + 'px', fontWeight: 700, color: base }}>{c.name}</p>
                    {c.organization && <p style={{ margin: '2px 0 0', fontSize: fs(9.5) + 'px', color: GRAY_LIGHT }}>{c.organization}{c.date ? ` · ${c.date}` : ''}</p>}
                  </div>
                ))}
              </div>
            </SideSection>
          )}

          <SideSection title="Qualités" base={base} mid={mid} fs={fs}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '10px' }}>
              {["Autonomie", "Rigueur", "Esprit d'équipe", "Curiosité", "Adaptabilité"].map((q, i) => (
                <span key={i} style={{ fontSize: fs(9.5) + 'px', fontWeight: 600, color: base, background: light, padding: '3px 8px', borderRadius: '20px', border: `1px solid ${mid}30` }}>
                  {q}
                </span>
              ))}
            </div>
          </SideSection>
        </div>

        {/* ── Colonne droite ──────────────────────────── */}
        <div style={{ flex: 1, padding: '22px 24px 22px 22px' }}>

          {ed.filter(e => e.degree || e.school).length > 0 && (
            <MainSection title="Formation" base={base} mid={mid} fs={fs}>
              {ed.filter(e => e.degree || e.school).map((e, i) => (
                <div key={i} style={{ marginBottom: '14px', paddingLeft: '14px', borderLeft: `2px solid ${light}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                    <p style={{ margin: 0, fontSize: fs(12) + 'px', fontWeight: 700, color: GRAY_TEXT }}>{e.degree}</p>
                    {(e.startDate || e.endDate) && (
                      <span style={{ fontSize: fs(10) + 'px', color: mid, fontWeight: 600, flexShrink: 0, background: light, padding: '1px 7px', borderRadius: '10px' }}>
                        {e.startDate}{e.endDate ? ` – ${e.endDate}` : ''}
                      </span>
                    )}
                  </div>
                  {e.school && <p style={{ margin: '3px 0 0', fontSize: fs(10.5) + 'px', color: GRAY_LIGHT }}>{e.school}</p>}
                </div>
              ))}
            </MainSection>
          )}

          {xp.filter(e => e.position || e.company).length > 0 && (
            <MainSection title="Expériences & Stages" base={base} mid={mid} fs={fs}>
              {xp.filter(e => e.position || e.company).map((e, i) => (
                <div key={i} style={{ marginBottom: '16px', paddingLeft: '14px', borderLeft: `2px solid ${light}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                    <p style={{ margin: 0, fontSize: fs(12) + 'px', fontWeight: 700, color: GRAY_TEXT }}>{e.position}</p>
                    <span style={{ fontSize: fs(10) + 'px', color: mid, fontWeight: 600, flexShrink: 0, background: light, padding: '1px 7px', borderRadius: '10px' }}>
                      {e.startDate}{e.current ? ' – Présent' : e.endDate ? ` – ${e.endDate}` : ''}
                    </span>
                  </div>
                  {e.company && <p style={{ margin: '3px 0 0', fontSize: fs(10.5) + 'px', color: GRAY_LIGHT, fontWeight: 600 }}>{e.company}</p>}
                  {e.description && (
                    <ul style={{ margin: '6px 0 0', padding: '0 0 0 14px' }}>
                      {e.description.split('\n').filter(Boolean).map((line, j) => (
                        <li key={j} style={{ fontSize: fs(10.5) + 'px', color: GRAY_TEXT, lineHeight: 1.55, marginBottom: '2px' }}>{line}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </MainSection>
          )}

          {pr.filter(p => p.name).length > 0 && (
            <MainSection title="Projets & Réalisations" base={base} mid={mid} fs={fs}>
              {pr.filter(p => p.name).map((p, i) => (
                <div key={i} style={{ marginBottom: '12px', padding: '10px 12px', background: pale, borderRadius: '8px', border: `1px solid ${light}` }}>
                  <p style={{ margin: 0, fontSize: fs(11.5) + 'px', fontWeight: 700, color: base }}>{p.name}</p>
                  {p.description && <p style={{ margin: '4px 0 0', fontSize: fs(10.5) + 'px', color: GRAY_TEXT, lineHeight: 1.5 }}>{p.description}</p>}
                  {p.link && <p style={{ margin: '4px 0 0', fontSize: fs(9.5) + 'px', color: mid }}>{p.link}</p>}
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
function ContactChip({ icon, value, fs }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,0.15)', borderRadius: '6px', padding: '4px 9px' }}>
      <span style={{ fontSize: fs(9) + 'px', color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>{icon}</span>
      <span style={{ fontSize: fs(10) + 'px', color: '#fff' }}>{value}</span>
    </div>
  )
}

function SideSection({ title, base, mid, children, fs }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
        <div style={{ width: '3px', height: '14px', background: mid, borderRadius: '2px', flexShrink: 0 }} />
        <p style={{ margin: 0, fontSize: fs(10) + 'px', fontWeight: 800, color: base, textTransform: 'uppercase', letterSpacing: '0.8px' }}>{title}</p>
      </div>
      {children}
    </div>
  )
}

function MainSection({ title, base, mid, children, fs }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <p style={{ margin: 0, fontSize: fs(11) + 'px', fontWeight: 800, color: base, textTransform: 'uppercase', letterSpacing: '0.8px' }}>{title}</p>
        <div style={{ flex: 1, height: '1.5px', background: mid, opacity: 0.25 }} />
      </div>
      {children}
    </div>
  )
}

function langWidth(level) {
  const map = { 'Natif': '100%', 'Courant': '85%', 'Avancé': '75%', 'Intermédiaire': '55%', 'Débutant': '30%', 'Notions': '20%' }
  return map[level] || '50%'
}
