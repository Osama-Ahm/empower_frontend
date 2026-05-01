'use client'

import { useEffect, useRef } from 'react'

const steps = [
  {
    num: '01',
    title: 'Sign Up & Configure',
    items: [
      'Create your account in under 2 minutes',
      'Upload your knowledge base — FAQs, scripts, pricing',
      'Choose voice, language, and AI model',
      'Connect your CRM and calendar',
    ],
  },
  {
    num: '02',
    title: 'Deploy Your Agent',
    items: [
      'Assign or port a phone number',
      'Test your agent live via the web widget',
      'Enable SMS, Slack, and webhook integrations',
      'Launch outbound campaigns (optional)',
    ],
  },
  {
    num: '03',
    title: 'Scale & Manage',
    items: [
      'Monitor calls, usage, and costs in real time',
      'Review flagged conversations and edge cases',
      'Manage multiple accounts from one dashboard',
      'Agent performance improves with every call',
    ],
  },
]

export function HowItWorks() {
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const line = lineRef.current
    if (!line) return
    const lineObs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { line.classList.add('visible'); lineObs.disconnect() }
    }, { threshold: 0.3 })
    lineObs.observe(line)
    return () => lineObs.disconnect()
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) }
      })
    }, { threshold: 0.08 })
    document.querySelectorAll('.reveal:not([data-obs])').forEach(el => {
      el.setAttribute('data-obs', '1'); obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <section id="how-it-works" className="lp-section" style={{ background: 'var(--bg2)' }}>
      <div className="lp-inner">
        <div style={{ marginBottom: 64 }}>
          <p className="lp-label reveal">Getting Started</p>
          <h2 className="lp-title reveal reveal-d1">Live in as little as 24 hours</h2>
          <p className="lp-sub reveal reveal-d2">We handle the technical setup. You focus on your business.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, position: 'relative' }}>
          <div ref={lineRef} className="lp-line-grow" style={{
            position: 'absolute', top: 32, left: '16.5%', right: '16.5%',
            height: 1, background: 'linear-gradient(to right, transparent, var(--lp-accent) 20%, var(--lp-accent) 80%, transparent)',
            pointerEvents: 'none', opacity: 0.4,
          }} />

          {steps.map((s, i) => (
            <div key={i} className={`reveal reveal-d${i + 1}`} style={{ padding: '0 32px 0 0' }}>
              <div style={{
                width: 52, height: 52, borderRadius: '50%',
                border: '1px solid rgba(45,212,191,0.3)', background: 'rgba(45,212,191,0.05)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--fh)', fontWeight: 700, fontSize: 13,
                color: 'var(--lp-accent)', marginBottom: 28, position: 'relative', zIndex: 1,
              }}>{s.num}</div>

              <h3 style={{
                fontFamily: 'var(--fh)', fontSize: 20, fontWeight: 700,
                marginBottom: 20, letterSpacing: '-0.02em',
              }}>{s.title}</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {s.items.map((item, j) => (
                  <div key={j} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <div style={{
                      width: 5, height: 5, borderRadius: '50%',
                      background: 'var(--text3)', marginTop: 8, flexShrink: 0,
                    }} />
                    <span style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.6 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
