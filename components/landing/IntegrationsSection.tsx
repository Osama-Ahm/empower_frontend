'use client'

import { useState } from 'react'

const integrations = [
  { cat: 'CRM', name: 'HubSpot', desc: 'Auto lead creation, deal syncing, activity logging' },
  { cat: 'CRM', name: 'GoHighLevel', desc: 'Contact push, opportunity creation, SMS automation' },
  { cat: 'CRM', name: 'Salesforce', desc: 'Lead gen, activity logging, pipeline management' },
  { cat: 'Calendar', name: 'Google Calendar', desc: 'Live availability checks, automatic event creation' },
  { cat: 'Calendar', name: 'Calendly', desc: 'Sync schedules, create bookable events mid-call' },
  { cat: 'Calendar', name: 'Outlook 365', desc: 'Same as Google Calendar, for Microsoft environments' },
  { cat: 'Telephony', name: 'Twilio', desc: 'Inbound/outbound voice, voicemail detection, SIP trunking' },
  { cat: 'Telephony', name: 'Telnyx', desc: 'SIP provider alternative, BYOC carrier support' },
  { cat: 'Telephony', name: 'Your Carrier', desc: 'Bring your own SIP trunk for enterprise deployments' },
  { cat: 'Messaging', name: 'SMS', desc: 'Appointment reminders and follow-ups via text' },
  { cat: 'Messaging', name: 'WhatsApp', desc: 'Multi-channel conversation continuity' },
  { cat: 'Messaging', name: 'Slack', desc: 'Team notifications and real-time alerts' },
  { cat: 'Automation', name: 'Zapier', desc: 'Unlock 6,000+ downstream integrations (post-MVP)' },
  { cat: 'Automation', name: 'n8n', desc: 'Self-hosted workflow automation for advanced pipelines' },
  { cat: 'Automation', name: 'Webhooks', desc: 'Custom integrations via REST for any workflow' },
]

const cats = ['All', 'CRM', 'Calendar', 'Telephony', 'Messaging', 'Automation']

export function IntegrationsSection() {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? integrations : integrations.filter(i => i.cat === filter)

  return (
    <section id="integrations" className="lp-section" style={{ background: 'var(--bg)' }}>
      <div className="lp-inner">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 52, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <p className="lp-label reveal">Integrations</p>
            <h2 className="lp-title reveal reveal-d1" style={{ marginBottom: 0 }}>Plugs into your existing stack</h2>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {cats.map(c => (
              <button key={c} onClick={() => setFilter(c)} style={{
                padding: '7px 16px', borderRadius: 100, fontSize: 13, fontWeight: 500,
                cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'var(--fb)',
                background: filter === c ? 'white' : 'transparent',
                color: filter === c ? 'black' : 'var(--text2)',
                border: filter === c ? '1px solid white' : '1px solid var(--borderl)',
              }}>{c}</button>
            ))}
          </div>
        </div>

        <div key={filter} className="lp-tab-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
          {shown.map((item, i) => {
            const initials = item.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
            return (
              <div key={i} className="lp-card" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 10,
                  background: 'var(--surface2)', border: '1px solid var(--borderl)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--fh)', fontWeight: 700, fontSize: 12,
                  color: 'var(--text2)', flexShrink: 0, letterSpacing: '0.05em',
                }}>{initials}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{item.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.5 }}>{item.desc}</div>
                  <span style={{
                    display: 'inline-block', marginTop: 8,
                    fontSize: 11, color: 'var(--text3)',
                    border: '1px solid var(--border)', borderRadius: 100,
                    padding: '2px 10px', letterSpacing: '0.06em', textTransform: 'uppercase',
                  }}>{item.cat}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
