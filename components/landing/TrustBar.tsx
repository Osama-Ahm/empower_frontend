const badges = [
  { label: '99.9% Uptime SLA', icon: '◉' },
  { label: 'AES-256 Encryption', icon: '◈' },
  { label: 'GDPR Compliant', icon: '◎' },
  { label: 'HIPAA Ready', icon: '◐' },
  { label: 'SOC 2 (in progress)', icon: '◌' },
  { label: '24/7 Support', icon: '◑' },
]

export function TrustBar() {
  return (
    <div style={{
      borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
      background: 'var(--bg)', padding: '32px 0',
    }}>
      <div className="lp-inner">
        <div style={{ display: 'flex', gap: 0, flexWrap: 'wrap' }}>
          {badges.map((b, i) => (
            <div key={i} style={{
              flex: '1 1 160px', display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 24px 8px 0', color: 'var(--text2)', fontSize: 13,
              borderRight: i < badges.length - 1 ? '1px solid var(--border)' : 'none',
              marginRight: i < badges.length - 1 ? 24 : 0,
            }}>
              <span style={{ fontSize: 16, color: 'var(--lp-accent)' }}>{b.icon}</span>
              {b.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
