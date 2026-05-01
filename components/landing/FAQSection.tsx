'use client'

import { useState } from 'react'

const faqs = [
  { q: 'What happens if I exceed my included minutes?', a: 'Overages are billed at a clear per-minute rate shown on your plan. You can set usage alerts to avoid surprises.' },
  { q: 'Can I change plans at any time?', a: 'Yes — upgrade or downgrade at any time. Changes take effect on your next billing cycle.' },
  { q: 'Is there a free trial?', a: 'Yes. Every account starts with a 14-day free trial. No credit card required.' },
  { q: 'Do you offer annual discounts?', a: 'Annual plans save approximately 20% compared to month-to-month pricing.' },
  { q: 'Is there a setup fee?', a: 'No setup fees, ever. Our team handles onboarding as part of your subscription.' },
  { q: 'What integrations are available on Starter?', a: 'Starter includes one CRM integration. Upgrade to Growth or Scale for access to all integrations.' },
]

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faqs" className="lp-section" style={{ background: 'var(--bg)' }}>
      <div className="lp-inner">
        <div style={{ marginBottom: 64 }}>
          <h2 style={{ fontFamily: 'var(--fh)', fontSize: 36, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 16 }}>Frequently Asked Questions</h2>
          <p style={{ fontSize: 18, color: 'var(--text2)', lineHeight: 1.6, maxWidth: '600px' }}>
            Find answers to common questions about our voice AI platform, pricing, and integrations.
          </p>
        </div>

        <div style={{ maxWidth: '700px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{
                border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden',
                background: open === i ? 'var(--surface)' : 'transparent', transition: 'background 0.2s',
              }}>
                <button onClick={() => setOpen(open === i ? null : i)} style={{
                  width: '100%', padding: '18px 24px', textAlign: 'left',
                  background: 'transparent', border: 'none', cursor: 'pointer',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  fontFamily: 'var(--fb)', color: 'var(--text)', fontSize: 14, fontWeight: 500,
                }}>
                  <span>{faq.q}</span>
                  <span style={{ color: 'var(--text3)', fontSize: 18, transform: open === i ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0, marginLeft: 16 }}>+</span>
                </button>
                {open === i && (
                  <div style={{ padding: '0 24px 18px', fontSize: 14, color: 'var(--text2)', lineHeight: 1.7 }}>{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
