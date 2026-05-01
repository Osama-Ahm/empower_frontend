'use client'

import { useState } from 'react'

const featureGroups = [
  {
    group: 'Core Capabilities',
    items: [
      { icon: '◎', title: '24/7 Autonomous Answering', desc: 'Every inbound call answered instantly, any time. No hold music, no missed opportunities.' },
      { icon: '◈', title: 'Human-Like Conversation', desc: 'Natural turn-taking, interruption management, and full context retention across every call.' },
      { icon: '◐', title: 'Sub-Second Response', desc: 'Optimized latency across all integrated features — callers never wait for a response.' },
      { icon: '◉', title: 'Premium Voice Quality', desc: 'Natural, professional, client-facing audio that sounds indistinguishable from a human agent.' },
      { icon: '◌', title: 'Multilingual Support', desc: 'Full production quality in English, Arabic, Spanish, French. 30+ languages on request.' },
    ],
  },
  {
    group: 'Intelligence & Learning',
    items: [
      { icon: '▣', title: 'Smart Call Summaries', desc: 'Word-for-word transcripts plus AI summaries of intent, outcome, and sentiment in real time.' },
      { icon: '▤', title: 'Self-Expanding Knowledge', desc: 'Unanswered questions flagged automatically; your FAQ library grows continuously.' },
      { icon: '▥', title: 'Lead Qualification', desc: 'Pre-defined questioning scores leads by intent with instant team notifications.' },
      { icon: '▦', title: 'Continuous AI Training', desc: 'Every call refines agent logic, tone, and accuracy over time — no manual retraining.' },
    ],
  },
  {
    group: 'Workflows & Automation',
    items: [
      { icon: '⊞', title: 'Real-Time Appointment Booking', desc: 'Live calendar integration with Google, Calendly, and Outlook to book, reschedule, or cancel mid-call.' },
      { icon: '⊟', title: 'Outbound Campaigns', desc: 'Dials from contact lists, detects voicemail, and schedules callbacks automatically.' },
      { icon: '⊠', title: 'Smart Call Transfers', desc: 'Warm intro to a live agent or instant handoff — with intelligent routing logic.' },
      { icon: '⊡', title: 'Emergency Escalation', desc: 'Detects critical phrases and initiates your on-call contact sequence immediately.' },
      { icon: '⊞', title: 'Multi-Channel Persistence', desc: 'Consistent conversation context across voice, SMS, and WhatsApp.' },
    ],
  },
  {
    group: 'Integration & Data',
    items: [
      { icon: '▷', title: 'CRM Synchronization', desc: 'Auto-push leads, notes, and statuses to HubSpot, GoHighLevel, and Salesforce.' },
      { icon: '▶', title: 'Complete Call Documentation', desc: 'Every call recorded, transcribed, and searchable — with AI summaries attached.' },
      { icon: '▸', title: 'Webhook Workflow Triggers', desc: 'Execute downstream actions based on call outcomes via REST webhooks.' },
      { icon: '▹', title: 'Website Voice-Chat Embed', desc: 'Drop an embeddable voice widget onto any website as an alternative to phone calls.' },
    ],
  },
]

export function FeaturesGrid() {
  const [activeGroup, setActiveGroup] = useState(0)

  return (
    <section id="features" className="lp-section dot-grid" style={{ background: 'var(--bg)' }}>
      <div className="lp-inner">
        <div style={{ marginBottom: 56 }}>
          <p className="lp-label reveal">Platform Features</p>
          <h2 className="lp-title reveal reveal-d1">Everything your voice operation needs</h2>
          <p className="lp-sub reveal reveal-d2">From first hello to closed deal — every step of the call journey, automated and intelligent.</p>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 40, flexWrap: 'wrap' }}>
          {featureGroups.map((g, i) => (
            <button key={i} onClick={() => setActiveGroup(i)} style={{
              padding: '8px 18px', borderRadius: 100, fontSize: 13, fontWeight: 500,
              cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'var(--fb)',
              background: activeGroup === i ? 'white' : 'transparent',
              color: activeGroup === i ? 'black' : 'var(--text2)',
              border: activeGroup === i ? '1px solid white' : '1px solid var(--borderl)',
            }}>{g.group}</button>
          ))}
        </div>

        <div key={activeGroup} className="lp-tab-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 16,
        }}>
          {featureGroups[activeGroup].items.map((f, i) => (
            <div key={i} className={`lp-card reveal reveal-d${Math.min(i + 1, 5)}`}
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: 'rgba(45,212,191,0.07)', border: '1px solid rgba(45,212,191,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, color: 'var(--lp-accent)',
              }}>{f.icon}</div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 6, fontFamily: 'var(--fh)' }}>{f.title}</div>
                <div style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
