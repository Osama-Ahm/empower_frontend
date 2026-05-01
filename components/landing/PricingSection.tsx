'use client'

import { useState, useMemo } from 'react'

const plans = [
  {
    name: 'Starter', price: 99, annualPrice: 79,
    desc: 'Perfect for small teams testing voice AI.', highlight: false,
    features: ['500 minutes included', '5 concurrent calls', '1 agent & knowledge base', '1 CRM integration', '1 language', '2-day support response'],
  },
  {
    name: 'Growth', price: 299, annualPrice: 239,
    desc: 'For growing businesses ready to scale.', highlight: true,
    features: ['2,000 minutes included', '20 concurrent calls', '5 agents, 10 knowledge bases', 'All CRM integrations', '4 languages (EN, AR, ES, FR)', 'HITL review dashboard', 'Priority support (4-hr response)'],
  },
  {
    name: 'Scale', price: 799, annualPrice: 639,
    desc: 'Enterprise-grade for high-volume operations.', highlight: false,
    features: ['6,000 minutes included', '50 concurrent calls', 'Unlimited agents & knowledge bases', 'All integrations + webhooks + Zapier', '30+ languages', 'Dedicated account manager', '1-hour support response'],
  },
]

const addons = [
  { name: 'Extra concurrent lines', price: '$8 / line / mo' },
  { name: 'Extra phone numbers', price: '$2 / number / mo' },
  { name: 'Extra knowledge bases', price: '$8 / KB / mo' },
  { name: 'Premium voice pack', price: '$20 / mo' },
  { name: 'Priority support', price: '$49 / mo' },
  { name: 'Additional language', price: '$15 / language / mo' },
]

const faqs = [
  { q: 'What happens if I exceed my included minutes?', a: 'Overages are billed at a clear per-minute rate shown on your plan. You can set usage alerts to avoid surprises.' },
  { q: 'Can I change plans at any time?', a: 'Yes — upgrade or downgrade at any time. Changes take effect on your next billing cycle.' },
  { q: 'Is there a free trial?', a: 'Yes. Every account starts with a 14-day free trial. No credit card required.' },
  { q: 'Do you offer annual discounts?', a: 'Annual plans save approximately 20% compared to month-to-month pricing.' },
  { q: 'Is there a setup fee?', a: 'No setup fees, ever. Our team handles onboarding as part of your subscription.' },
  { q: 'What integrations are available on Starter?', a: 'Starter includes one CRM integration. Upgrade to Growth or Scale for access to all integrations.' },
]

const pkgFeatureGroups = [
  {
    group: 'Core',
    items: [
      { id: 'inbound', label: 'Inbound Call Handling', price: 0, included: true },
      { id: 'transcripts', label: 'Call Transcripts & Summaries', price: 0, included: true },
      { id: 'crm1', label: '1 CRM Integration', price: 0, included: true },
    ],
  },
  {
    group: 'Add-ons',
    items: [
      { id: 'outbound', label: 'Outbound Campaigns', price: 49 },
      { id: 'multilang', label: 'Multilingual Support (4 languages)', price: 39 },
      { id: 'all_crm', label: 'All CRM Integrations', price: 29 },
      { id: 'calendar', label: 'Calendar Booking (all)', price: 19 },
      { id: 'whatsapp', label: 'WhatsApp Integration', price: 25 },
      { id: 'hitl', label: 'Human-in-the-Loop Review', price: 35 },
      { id: 'webhooks', label: 'Webhooks & Zapier', price: 29 },
      { id: 'voice_embed', label: 'Website Voice Embed', price: 19 },
    ],
  },
]

function PlanCard({ plan, annual }: { plan: typeof plans[0]; annual: boolean }) {
  const price = annual ? plan.annualPrice : plan.price
  const inv = plan.highlight

  return (
    <div style={{
      background: inv ? 'white' : 'var(--surface)',
      border: `1px solid ${inv ? 'white' : 'var(--border)'}`,
      borderRadius: 20, padding: '36px 32px',
      display: 'flex', flexDirection: 'column',
      position: 'relative',
      boxShadow: inv ? '0 0 60px rgba(45,212,191,0.12), 0 0 30px rgba(255,255,255,0.06)' : 'none',
    }}>
      {inv && (
        <div style={{
          position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)',
          background: 'white', color: 'black',
          fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
          padding: '4px 16px', borderRadius: 100, whiteSpace: 'nowrap',
        }}>MOST POPULAR</div>
      )}

      <div style={{ color: inv ? '#111' : 'var(--text2)', fontSize: 13, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
        {plan.name}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
        <span style={{ fontFamily: 'var(--fh)', fontSize: 48, fontWeight: 800, color: inv ? '#000' : 'var(--text)', letterSpacing: '-0.04em' }}>
          ${price}
        </span>
        <span style={{ fontSize: 14, color: inv ? '#666' : 'var(--text3)' }}>/mo</span>
      </div>
      {annual && (
        <div style={{ fontSize: 12, color: inv ? '#888' : 'var(--text3)', marginBottom: 4 }}>
          Billed annually · Save ${(plan.price - plan.annualPrice) * 12}/yr
        </div>
      )}
      <div style={{ fontSize: 14, color: inv ? '#555' : 'var(--text2)', marginBottom: 28, marginTop: 4 }}>{plan.desc}</div>

      <button style={{
        padding: '13px 0', borderRadius: 100, fontSize: 14, fontWeight: 600,
        cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'var(--fb)',
        marginBottom: 28, width: '100%',
        background: inv ? 'black' : 'transparent',
        color: inv ? 'white' : 'var(--text)',
        border: inv ? '1px solid black' : '1px solid var(--borderl)',
      }}>
        Get started
      </button>

      <div style={{ height: 1, background: inv ? 'rgba(0,0,0,0.1)' : 'var(--border)', marginBottom: 24 }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {plan.features.map((f, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: 3 }}>
              <path d="M2.5 7L6 10.5L11.5 3.5" stroke={inv ? '#000' : 'var(--text2)'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span style={{ fontSize: 13, color: inv ? '#333' : 'var(--text2)', lineHeight: 1.5 }}>{f}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ROICalc() {
  const [calls, setCalls] = useState(500)
  const [duration, setDuration] = useState(5)
  const [costPerCall, setCostPerCall] = useState(8)

  const currentCost = calls * costPerCall
  const minutes = calls * duration

  const aiCost = useMemo(() => {
    if (minutes <= 500) return 99 + Math.max(0, (minutes - 500) * 0.05)
    if (minutes <= 2000) return 299 + Math.max(0, (minutes - 2000) * 0.05)
    return 799 + Math.max(0, (minutes - 6000) * 0.04)
  }, [minutes])

  const savings = Math.max(0, currentCost - aiCost)
  const roi = currentCost > 0 ? Math.round((savings / currentCost) * 100) : 0

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 40, marginTop: 64 }}>
      <div style={{ marginBottom: 36 }}>
        <h3 style={{ fontFamily: 'var(--fh)', fontSize: 22, fontWeight: 800, letterSpacing: '-0.025em', marginBottom: 4 }}>ROI Calculator</h3>
        <p style={{ fontSize: 14, color: 'var(--text2)' }}>See how much you'd save vs. traditional call handling</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
        <div>
          {[
            { label: 'Calls per month', value: calls, min: 50, max: 5000, step: 50, set: setCalls, fmt: (v: number) => v.toLocaleString() },
            { label: 'Avg call duration (min)', value: duration, min: 1, max: 30, step: 1, set: setDuration, fmt: (v: number) => `${v} min` },
            { label: 'Current cost per call', value: costPerCall, min: 1, max: 50, step: 1, set: setCostPerCall, fmt: (v: number) => `$${v}` },
          ].map(s => (
            <div key={s.label} style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 13, color: 'var(--text2)' }}>{s.label}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{s.fmt(s.value)}</span>
              </div>
              <input type="range" min={s.min} max={s.max} step={s.step} value={s.value}
                onChange={e => s.set(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'white', cursor: 'pointer' }}
              />
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { label: 'Current monthly spend', value: `$${currentCost.toLocaleString()}`, sub: `${calls} calls × $${costPerCall}`, highlight: false },
            { label: 'Estimated AI cost', value: `$${Math.round(aiCost).toLocaleString()}`, sub: `${minutes.toLocaleString()} minutes`, highlight: false },
            { label: 'Monthly savings', value: `$${Math.round(savings).toLocaleString()}`, sub: `${roi}% reduction`, highlight: true },
            { label: '12-month savings', value: `$${Math.round(savings * 12).toLocaleString()}`, sub: 'Annual ROI', highlight: false },
          ].map((stat, i) => (
            <div key={i} style={{
              padding: '16px 20px', borderRadius: 12,
              background: stat.highlight ? 'rgba(255,255,255,0.06)' : 'var(--surface2)',
              border: `1px solid ${stat.highlight ? 'var(--borderl)' : 'var(--border)'}`,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 2 }}>{stat.label}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>{stat.sub}</div>
              </div>
              <div style={{
                fontFamily: 'var(--fh)', fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em',
                color: stat.highlight ? 'var(--text)' : 'var(--text2)',
              }}>{stat.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function PackageBuilder() {
  const [step, setStep] = useState(1)
  const [basePlan, setBasePlan] = useState<'starter' | 'growth' | 'scale'>('growth')
  const [selected, setSelected] = useState(new Set(['inbound', 'transcripts', 'crm1']))
  const [minutes, setMinutes] = useState(2000)
  const [lines, setLines] = useState(20)
  const [agents, setAgents] = useState(5)

  const basePrices = { starter: 99, growth: 299, scale: 799 } as const
  const basePrice = basePrices[basePlan]
  const allItems = pkgFeatureGroups.flatMap(g => g.items)

  const addonTotal = allItems.filter(f => selected.has(f.id) && !('included' in f && f.included))
    .reduce((acc, f) => acc + (f.price || 0), 0)

  const includedMinutes = { starter: 500, growth: 2000, scale: 6000 }
  const extraMinutesCost = Math.max(0, minutes - includedMinutes[basePlan]) * 0.05
  const total = basePrice + addonTotal + Math.round(extraMinutesCost)

  const toggle = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, overflow: 'hidden', marginTop: 64 }}>
      <div style={{ padding: '28px 40px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--fh)', fontSize: 22, fontWeight: 800, letterSpacing: '-0.025em' }}>Package Builder</h3>
          <p style={{ fontSize: 14, color: 'var(--text2)', marginTop: 4 }}>Build a custom plan and see your price instantly</p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {[1, 2, 3].map(s => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button onClick={() => setStep(s)} style={{
                width: 32, height: 32, borderRadius: '50%', border: 'none',
                background: step === s ? 'white' : step > s ? 'rgba(255,255,255,0.15)' : 'var(--surface2)',
                color: step === s ? 'black' : 'var(--text2)',
                fontSize: 13, fontWeight: 700, cursor: 'pointer',
                fontFamily: 'var(--fb)',
              }}>{s}</button>
              {s < 3 && <div style={{ width: 20, height: 1, background: 'var(--borderl)' }} />}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px' }}>
        <div style={{ padding: '36px 40px', borderRight: '1px solid var(--border)' }}>
          {step === 1 && (
            <div>
              <h4 style={{ fontFamily: 'var(--fh)', fontWeight: 700, fontSize: 17, marginBottom: 20 }}>Choose a base plan</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {(['starter', 'growth', 'scale'] as const).map(p => (
                  <button key={p} onClick={() => setBasePlan(p)} style={{
                    padding: '16px 20px', borderRadius: 12, textAlign: 'left',
                    cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'var(--fb)',
                    background: basePlan === p ? 'rgba(255,255,255,0.07)' : 'var(--surface2)',
                    border: basePlan === p ? '1px solid var(--borderl)' : '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', textTransform: 'capitalize', marginBottom: 2 }}>{p}</div>
                      <div style={{ fontSize: 13, color: 'var(--text2)' }}>
                        {{ starter: '500 min · 5 concurrent', growth: '2,000 min · 20 concurrent', scale: '6,000 min · 50 concurrent' }[p]}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontFamily: 'var(--fh)', fontWeight: 800, fontSize: 18, color: 'var(--text)' }}>
                        ${basePrices[p]}<span style={{ fontSize: 12, fontWeight: 400, color: 'var(--text2)' }}>/mo</span>
                      </span>
                      <div style={{
                        width: 18, height: 18, borderRadius: '50%',
                        border: `2px solid ${basePlan === p ? 'white' : 'var(--borderl)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        {basePlan === p && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'white' }} />}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <button className="lp-btn-primary" style={{ marginTop: 24 }} onClick={() => setStep(2)}>Next: Add Features →</button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h4 style={{ fontFamily: 'var(--fh)', fontWeight: 700, fontSize: 17, marginBottom: 20 }}>Customize your features</h4>
              {pkgFeatureGroups.map((g, gi) => (
                <div key={gi} style={{ marginBottom: 28 }}>
                  <div style={{ fontSize: 11, letterSpacing: '0.1em', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 12 }}>{g.group}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {g.items.map(f => {
                      const isIncluded = 'included' in f && f.included
                      return (
                        <div key={f.id} onClick={() => !isIncluded && toggle(f.id)} style={{
                          padding: '14px 18px', borderRadius: 10,
                          background: selected.has(f.id) ? 'rgba(255,255,255,0.05)' : 'var(--surface2)',
                          border: `1px solid ${selected.has(f.id) ? 'var(--borderl)' : 'var(--border)'}`,
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          cursor: isIncluded ? 'default' : 'pointer', transition: 'all 0.15s',
                          opacity: isIncluded ? 0.6 : 1,
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{
                              width: 18, height: 18, borderRadius: 5,
                              border: `1.5px solid ${selected.has(f.id) ? 'white' : 'var(--borderl)'}`,
                              background: selected.has(f.id) ? 'white' : 'transparent',
                              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                            }}>
                              {selected.has(f.id) && (
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                  <path d="M2 5L4.2 7.5L8 2.5" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              )}
                            </div>
                            <span style={{ fontSize: 14, color: 'var(--text)' }}>{f.label}</span>
                          </div>
                          <span style={{ fontSize: 13, color: 'var(--text2)' }}>
                            {isIncluded ? 'Included' : `+$${f.price}/mo`}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="lp-btn-ghost" onClick={() => setStep(1)}>← Back</button>
                <button className="lp-btn-primary" onClick={() => setStep(3)}>Next: Configure Usage →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h4 style={{ fontFamily: 'var(--fh)', fontWeight: 700, fontSize: 17, marginBottom: 24 }}>Configure usage limits</h4>
              {[
                { label: 'Monthly minutes', value: minutes, set: setMinutes, min: 500, max: 10000, step: 100, fmt: (v: number) => `${v.toLocaleString()} min` },
                { label: 'Concurrent lines', value: lines, set: setLines, min: 5, max: 100, step: 5, fmt: (v: number) => `${v} lines` },
                { label: 'Active agents', value: agents, set: setAgents, min: 1, max: 50, step: 1, fmt: (v: number) => `${v} agents` },
              ].map(s => (
                <div key={s.label} style={{ marginBottom: 28 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                    <span style={{ fontSize: 14, color: 'var(--text2)' }}>{s.label}</span>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{s.fmt(s.value)}</span>
                  </div>
                  <input type="range" min={s.min} max={s.max} step={s.step} value={s.value}
                    onChange={e => s.set(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'white', cursor: 'pointer' }} />
                </div>
              ))}
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="lp-btn-ghost" onClick={() => setStep(2)}>← Back</button>
                <button className="lp-btn-primary">Get My Quote →</button>
              </div>
            </div>
          )}
        </div>

        <div style={{ padding: '36px 28px', background: 'var(--surface2)' }}>
          <h4 style={{ fontFamily: 'var(--fh)', fontWeight: 700, fontSize: 15, marginBottom: 24, letterSpacing: '-0.01em' }}>Your package</h4>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>Base Plan</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
              <span style={{ color: 'var(--text)', textTransform: 'capitalize' }}>{basePlan}</span>
              <span style={{ color: 'var(--text2)' }}>${basePrice}/mo</span>
            </div>
          </div>
          {addonTotal > 0 && (
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>Add-ons</div>
              {allItems.filter(f => selected.has(f.id) && !('included' in f && f.included)).map(f => (
                <div key={f.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text2)', marginBottom: 6 }}>
                  <span>{f.label}</span><span>+${f.price}</span>
                </div>
              ))}
            </div>
          )}
          <div style={{ height: 1, background: 'var(--border)', margin: '20px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
            <span style={{ fontSize: 13, color: 'var(--text2)' }}>Estimated total</span>
            <span style={{ fontFamily: 'var(--fh)', fontSize: 26, fontWeight: 800, letterSpacing: '-0.03em' }}>
              ${total}<span style={{ fontSize: 12, fontWeight: 400, color: 'var(--text2)' }}>/mo</span>
            </span>
          </div>
          <button className="lp-btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px 0' }}>
            Start with this plan
          </button>
          <div style={{ textAlign: 'center', marginTop: 12, fontSize: 12, color: 'var(--text3)' }}>
            14-day free trial · No credit card required
          </div>
        </div>
      </div>
    </div>
  )
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div style={{ marginTop: 64 }}>
      <h3 style={{ fontFamily: 'var(--fh)', fontSize: 24, fontWeight: 800, letterSpacing: '-0.025em', marginBottom: 28 }}>Frequently asked questions</h3>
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
  )
}

export function PricingSection() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="lp-section" style={{ background: 'var(--bg)' }}>
      <div className="lp-inner">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p className="lp-label reveal">Pricing</p>
          <h2 className="lp-title reveal reveal-d1">Simple, transparent pricing</h2>
          <p className="lp-sub reveal reveal-d2" style={{ margin: '0 auto 32px' }}>No hidden fees. Clear overage rates. ROI-positive from day one.</p>

          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 12,
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 100, padding: '6px 8px 6px 16px',
          }}>
            <span style={{ fontSize: 14, color: annual ? 'var(--text2)' : 'var(--text)' }}>Monthly</span>
            <button onClick={() => setAnnual(!annual)} style={{
              width: 44, height: 24, borderRadius: 100, border: 'none', cursor: 'pointer', transition: 'all 0.2s',
              background: annual ? 'white' : 'var(--surface2)', position: 'relative',
            }}>
              <div style={{
                width: 18, height: 18, borderRadius: '50%', position: 'absolute', top: 3,
                background: annual ? 'black' : 'var(--borderl)',
                left: annual ? 22 : 3, transition: 'left 0.2s',
              }} />
            </button>
            <span style={{ fontSize: 14, color: annual ? 'var(--text)' : 'var(--text2)' }}>Annual</span>
            {annual && <span style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--text)', fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 100 }}>Save ~20%</span>}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 20 }}>
          {plans.map((p, i) => <PlanCard key={i} plan={p} annual={annual} />)}
        </div>

        <div className="lp-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: 16 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, fontFamily: 'var(--fh)', marginBottom: 4 }}>Custom — Enterprise</div>
            <div style={{ fontSize: 14, color: 'var(--text2)' }}>Unlimited scale, dedicated infrastructure, custom SLAs, and a named account manager.</div>
          </div>
          <button className="lp-btn-ghost" style={{ flexShrink: 0, marginLeft: 32 }}>Talk to sales →</button>
        </div>

        <div style={{ marginTop: 64 }}>
          <h3 style={{ fontFamily: 'var(--fh)', fontSize: 22, fontWeight: 800, letterSpacing: '-0.025em', marginBottom: 24 }}>Add-ons</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
            {addons.map((a, i) => (
              <div key={i} className="lp-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 22px' }}>
                <span style={{ fontSize: 14 }}>{a.name}</span>
                <span style={{ fontSize: 13, color: 'var(--text2)', flexShrink: 0, marginLeft: 12 }}>{a.price}</span>
              </div>
            ))}
          </div>
        </div>

        <ROICalc />
        <PackageBuilder />
        <FAQ />
      </div>
    </section>
  )
}
