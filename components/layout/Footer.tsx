'use client'

const cols = [
  { head: 'Product', links: ['Features', 'How It Works', 'Integrations', 'Pricing', 'Demo', 'Roadmap'] },
  { head: 'Use Cases', links: ['Real Estate', 'Healthcare', 'E-Commerce', 'Financial Services', 'Automotive', 'Home Services'] },
  { head: 'Resources', links: ['Documentation', 'Help Center', 'Blog', 'Webinars', 'API Reference', 'Status'] },
  { head: 'Company', links: ['About', 'Careers', 'Contact', 'Press Kit', 'Privacy Policy', 'Terms of Service'] },
]

export function Footer() {
  return (
    <footer style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)', padding: '72px 0 40px' }}>
      <div className="lp-inner">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 48, marginBottom: 64 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 28, height: 28, background: 'white', borderRadius: 6,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <rect x="1" y="5" width="2" height="6" rx="1" fill="black"/>
                  <rect x="5" y="2" width="2" height="12" rx="1" fill="black"/>
                  <rect x="9" y="4" width="2" height="8" rx="1" fill="black"/>
                  <rect x="13" y="6" width="2" height="4" rx="1" fill="black"/>
                </svg>
              </div>
              <span style={{ fontFamily: 'var(--fh)', fontWeight: 700, fontSize: 14, letterSpacing: '-0.02em' }}>Empower AI 365</span>
            </div>
            <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.65, maxWidth: 260, marginBottom: 24 }}>
              Intelligent voice agents for every business. Available 24/7. Fluent in 30+ languages.
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              <input placeholder="Your email" style={{
                flex: 1, padding: '9px 14px', borderRadius: 8, fontSize: 13,
                background: 'var(--surface)', border: '1px solid var(--border)',
                color: 'var(--text)', outline: 'none', fontFamily: 'var(--fb)', minWidth: 0,
              }} />
              <button className="lp-btn-primary" style={{ padding: '9px 16px', fontSize: 13, flexShrink: 0 }}>Subscribe</button>
            </div>
          </div>

          {cols.map(col => (
            <div key={col.head}>
              <div style={{
                fontSize: 12, fontWeight: 600, color: 'var(--text3)',
                letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16,
              }}>{col.head}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map(l => (
                  <a key={l} href="#" style={{ fontSize: 14, color: 'var(--text2)', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text2)')}
                  >{l}</a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ height: 1, background: 'var(--border)', marginBottom: 28 }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <span style={{ fontSize: 13, color: 'var(--text3)' }}>© 2025 Empower AI 365. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'DPA'].map(l => (
              <a key={l} href="#" style={{ fontSize: 13, color: 'var(--text3)', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text2)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text3)')}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
