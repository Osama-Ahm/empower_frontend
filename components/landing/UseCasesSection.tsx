'use client'

import { useState } from 'react'

const useCases = [
  {
    vertical: 'Real Estate', icon: '⌂',
    benefits: ['Qualify leads 24/7, even after hours', 'Schedule property showings mid-call', 'Auto-sync contacts and notes to your CRM'],
  },
  {
    vertical: 'Healthcare & Dental', icon: '+',
    benefits: ['Answer patient questions around the clock', 'Book, reschedule, and cancel appointments', 'Send automated follow-up reminders'],
  },
  {
    vertical: 'E-Commerce', icon: '◻',
    benefits: ['Handle support calls and return requests', 'Upsell and cross-sell during conversations', 'Provide order status without human agents'],
  },
  {
    vertical: 'Financial Services', icon: '$',
    benefits: ['Qualify loan and insurance applicants', 'Handle routine customer service inquiries', 'Maintain compliance logging on every call'],
  },
  {
    vertical: 'Automotive', icon: '◈',
    benefits: ['Schedule test drives automatically', 'Answer inventory and pricing questions', 'Score and route inbound leads instantly'],
  },
  {
    vertical: 'Home Services', icon: '⚙',
    benefits: ['Provide instant quote estimations', 'Schedule service appointments 24/7', 'Send dispatch notifications to field teams'],
  },
]

export function UseCasesSection() {
  const [active, setActive] = useState(0)

  return (
    <section id="use-cases" className="lp-section" style={{ background: 'var(--bg2)' }}>
      <div className="lp-inner">
        <div style={{ marginBottom: 56 }}>
          <p className="lp-label reveal">Use Cases</p>
          <h2 className="lp-title reveal reveal-d1">Built for your industry</h2>
          <p className="lp-sub reveal reveal-d2">Voice AI that understands the nuances of your vertical — not just generic call handling.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 24, alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {useCases.map((u, i) => (
              <button key={i} onClick={() => setActive(i)} style={{
                padding: '14px 20px', borderRadius: 12, textAlign: 'left',
                cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'var(--fb)',
                fontSize: 14, fontWeight: active === i ? 600 : 400,
                background: active === i ? 'var(--surface2)' : 'transparent',
                color: active === i ? 'var(--text)' : 'var(--text2)',
                border: active === i ? '1px solid var(--borderl)' : '1px solid transparent',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <span style={{
                  width: 28, height: 28, borderRadius: 7,
                  background: active === i ? 'var(--surface)' : 'transparent',
                  border: active === i ? '1px solid var(--border)' : '1px solid transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
                }}>{u.icon}</span>
                {u.vertical}
              </button>
            ))}
          </div>

          <div className="lp-card" style={{ padding: 48 }}>
            <div style={{ fontSize: 40, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 64, height: 64, borderRadius: 16,
                background: 'var(--surface2)', border: '1px solid var(--borderl)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
              }}>{useCases[active].icon}</div>
              <div>
                <div style={{ fontFamily: 'var(--fh)', fontSize: 26, fontWeight: 800, letterSpacing: '-0.025em' }}>
                  {useCases[active].vertical}
                </div>
                <div style={{ fontSize: 14, color: 'var(--text2)', fontFamily: 'var(--fb)', marginTop: 2 }}>
                  AI voice agents for your industry
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 36 }}>
              {useCases[active].benefits.map((b, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    border: '1px solid rgba(45,212,191,0.3)', flexShrink: 0, marginTop: 1,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5L4.5 7.5L8 2.5" stroke="var(--lp-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.6 }}>{b}</span>
                </div>
              ))}
            </div>

            <button className="lp-btn-primary" style={{ fontSize: 14, padding: '11px 26px' }}>
              Explore {useCases[active].vertical} →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
