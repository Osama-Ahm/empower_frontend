'use client'

import { useState } from 'react'

const testimonials = [
  {
    quote: "We went from missing 40% of after-hours calls to capturing every single lead. The agent books appointments better than our front desk.",
    name: "Sarah Okonkwo", title: "Principal Broker", company: "Apex Realty Group", initial: "S",
  },
  {
    quote: "Our patient no-show rate dropped by 28% in the first month. The appointment reminders and rescheduling flow are flawless.",
    name: "Dr. Faisal Al-Rashid", title: "Practice Director", company: "Luma Dental", initial: "F",
  },
  {
    quote: "I was skeptical about AI handling customer calls, but the transcripts are accurate, the handoffs are smooth, and our team actually trusts it now.",
    name: "Megan Lau", title: "Head of Support", company: "Buildify Commerce", initial: "M",
  },
  {
    quote: "Setup took less than a day. By end of week one, the agent had qualified 60 inbound leads without a single human touch.",
    name: "Carlos Mendes", title: "Growth Director", company: "Summit Financial", initial: "C",
  },
]

export function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const t = testimonials[active]

  return (
    <section id="testimonials" className="lp-section" style={{ background: 'var(--bg2)' }}>
      <div className="lp-inner">
        <div style={{ marginBottom: 64 }}>
          <p className="lp-label reveal">Customer Stories</p>
          <h2 className="lp-title reveal reveal-d1">Businesses running on Empower AI 365</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 64, color: 'var(--border)', fontFamily: 'var(--fh)', lineHeight: 1, marginBottom: 16, userSelect: 'none' }}>"</div>
            <p style={{
              fontSize: 'clamp(18px, 2vw, 22px)', lineHeight: 1.55,
              fontFamily: 'var(--fh)', fontWeight: 500, letterSpacing: '-0.02em',
              color: 'var(--text)', marginBottom: 36,
            }}>{t.quote}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'var(--surface2)', border: '1px solid var(--borderl)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--fh)', fontWeight: 700, fontSize: 16, color: 'var(--text2)',
              }}>{t.initial}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{t.name}</div>
                <div style={{ fontSize: 13, color: 'var(--text2)' }}>{t.title}, {t.company}</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {testimonials.map((t2, i) => (
              <button key={i} onClick={() => setActive(i)} style={{
                padding: '18px 22px', borderRadius: 12, textAlign: 'left',
                cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'var(--fb)',
                background: active === i ? 'var(--surface)' : 'transparent',
                border: `1px solid ${active === i ? 'var(--borderl)' : 'transparent'}`,
                display: 'flex', alignItems: 'center', gap: 14,
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'var(--surface2)', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontFamily: 'var(--fh)', fontWeight: 700, color: 'var(--text2)', flexShrink: 0,
                }}>{t2.initial}</div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: 14, fontWeight: active === i ? 600 : 400, color: active === i ? 'var(--text)' : 'var(--text2)' }}>{t2.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>{t2.company}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
