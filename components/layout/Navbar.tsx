'use client'

import { useState, useEffect } from 'react'

const links = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Integrations', href: '#integrations' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
      height: 64,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 40px',
      background: scrolled ? 'rgba(5,5,5,0.88)' : 'transparent',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      backdropFilter: scrolled ? 'blur(24px)' : 'none',
      transition: 'background 0.35s, border-color 0.35s, backdrop-filter 0.35s',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
        <div style={{
          width: 30, height: 30, background: 'white', borderRadius: 7,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="1" y="5" width="2" height="6" rx="1" fill="black"/>
            <rect x="5" y="2" width="2" height="12" rx="1" fill="black"/>
            <rect x="9" y="4" width="2" height="8" rx="1" fill="black"/>
            <rect x="13" y="6" width="2" height="4" rx="1" fill="black"/>
          </svg>
        </div>
        <span style={{
          fontFamily: 'var(--fh)', fontWeight: 700, fontSize: 15,
          letterSpacing: '-0.025em', color: 'var(--text)',
        }}>Empower AI 365</span>
      </div>

      <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
        {links.map(({ label, href }) => (
          <a key={label} href={href} className="lp-nav-link">{label}</a>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <button className="lp-btn-ghost" style={{ padding: '8px 20px', fontSize: 13 }}>Sign in</button>
        <button className="lp-btn-primary" style={{ padding: '8px 20px', fontSize: 13 }}>Start Free Trial</button>
      </div>
    </nav>
  )
}
