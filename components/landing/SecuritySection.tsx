const items = [
  { title: 'Data Security', desc: 'AES-256 encryption at rest, TLS 1.3 in transit. Encrypted secrets vault for all credentials.' },
  { title: 'Privacy', desc: 'GDPR-compliant, CCPA-ready. Data Processing Agreements available. EU data residency option.' },
  { title: 'Compliance', desc: 'SOC 2 Type II audit in progress. HIPAA-compatible configuration available for healthcare.' },
  { title: 'Audit Logs', desc: 'Full immutable audit trail for every action — admin, agent, and API — with timestamps.' },
  { title: 'Call Recording', desc: 'Customer-configurable retention: 30, 90, or 365 days. Optional PII redaction on transcripts.' },
  { title: 'Infrastructure', desc: 'Auto-failover, multi-region redundancy, and auto-scaling to handle any call volume.' },
]

export function SecuritySection() {
  return (
    <section id="security" className="lp-section" style={{ background: 'var(--bg)' }}>
      <div className="lp-inner">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
          <div>
            <p className="lp-label reveal">Security & Compliance</p>
            <h2 className="lp-title reveal reveal-d1">Enterprise-grade from day one</h2>
            <p className="lp-sub reveal reveal-d2">Every call encrypted, every action logged, every compliance requirement anticipated.</p>
            <div style={{ marginTop: 40 }}>
              <div style={{ padding: '20px 24px', background: 'var(--surface)', border: '1px solid rgba(45,212,191,0.2)', borderRadius: 14, boxShadow: '0 0 20px rgba(45,212,191,0.04)' }}>
                <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 4 }}>Architecture</div>
                <div style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.65 }}>
                  Built on redundant infrastructure with sub-second response times,
                  automatic failover, and elastic scaling — whether you handle 10 or 10,000 calls simultaneously.
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {items.map((item, i) => (
              <div key={i} className={`lp-card reveal reveal-d${Math.min(i + 1, 5)}`} style={{ padding: 22 }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8, fontFamily: 'var(--fh)' }}>{item.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.55 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
