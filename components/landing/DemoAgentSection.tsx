'use client'

import { useState } from 'react'

const useCaseOptions = [
  'Receptionist',
  'Appointment Setter',
  'Lead Qualification',
  'Customer Service',
  'Outbound Sales',
  'Survey & Feedback',
]

function GlowOrb({ pulsing }: { pulsing: boolean }) {
  return (
    <div style={{ position: 'relative', width: 220, height: 220, margin: '0 auto', animation: 'float 4s ease-in-out infinite' }}>
      {pulsing && [1, 2].map(i => (
        <div key={i} style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          border: '1px solid rgba(45,212,191,0.25)',
          animation: `orbRing 2s ease-out ${i * 0.7}s infinite`,
        }} />
      ))}
      <div style={{
        width: '100%', height: '100%', borderRadius: '50%',
        background: 'radial-gradient(circle at 38% 38%, rgba(45,212,191,0.28) 0%, rgba(45,212,191,0.1) 35%, rgba(167,139,250,0.06) 65%, transparent 100%)',
        border: '1px solid rgba(45,212,191,0.18)',
        boxShadow: pulsing
          ? '0 0 70px rgba(45,212,191,0.2), 0 0 30px rgba(167,139,250,0.1), inset 0 0 40px rgba(45,212,191,0.06)'
          : '0 0 40px rgba(45,212,191,0.1), inset 0 0 20px rgba(45,212,191,0.03)',
        animation: pulsing ? 'orbPulse 2.2s ease-in-out infinite' : 'none',
        transition: 'box-shadow 0.6s',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{
          width: '55%', height: '55%', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(45,212,191,0.22) 0%, rgba(167,139,250,0.08) 60%, transparent 100%)',
        }} />
      </div>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '13px 0', fontSize: 15,
  background: 'transparent', border: 'none',
  borderBottom: '1px solid var(--borderl)',
  color: 'var(--text)', outline: 'none',
  fontFamily: 'var(--fb)',
  transition: 'border-color 0.2s',
}

const labelStyle: React.CSSProperties = {
  fontSize: 11, fontWeight: 600, letterSpacing: '0.1em',
  textTransform: 'uppercase', color: 'var(--text3)',
  display: 'block', marginBottom: 0,
}

export function DemoAgentSection() {
  const [useCase, setUseCase] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [calling, setCalling] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!useCase || !name || !phone) return
    setCalling(true)
    setTimeout(() => { setCalling(false); setSubmitted(true) }, 2200)
  }

  return (
    <section id="demo" style={{ padding: '100px 0', background: 'var(--bg2)' }}>
      <div className="lp-inner">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p className="lp-label reveal">Live Demo</p>
          <h2 className="lp-title reveal reveal-d1">Try our AI agent live</h2>
          <p className="lp-sub reveal reveal-d2" style={{ margin: '0 auto' }}>
            Enter your details and receive a real call from our AI agent — experience it firsthand.
          </p>
        </div>

        <div className="reveal reveal-d3" style={{
          maxWidth: 900, margin: '0 auto',
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 24, overflow: 'hidden',
        }}>
          <div style={{
            padding: '56px 48px', display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 40,
            borderRight: '1px solid var(--border)',
            background: 'var(--bg)',
          }}>
            <GlowOrb pulsing={calling || submitted} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
              {useCaseOptions.map(u => (
                <button key={u} onClick={() => setUseCase(u)} style={{
                  padding: '7px 16px', borderRadius: 100, fontSize: 13, fontWeight: 500,
                  cursor: 'pointer', transition: 'all 0.18s', fontFamily: 'var(--fb)',
                  background: useCase === u ? 'white' : 'transparent',
                  color: useCase === u ? 'black' : 'var(--text2)',
                  border: useCase === u ? '1px solid white' : '1px solid var(--borderl)',
                }}>{u}</button>
              ))}
            </div>
          </div>

          <div style={{ padding: '56px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {submitted ? (
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  border: '1px solid var(--borderl)', margin: '0 auto 20px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <path d="M4 11L9 16L18 6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 style={{ fontFamily: 'var(--fh)', fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Calling you now</h3>
                <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.65 }}>
                  Our AI agent is dialing <strong style={{ color: 'var(--text)' }}>{phone}</strong>.<br />
                  Pick up to experience the demo.
                </p>
                <button className="lp-btn-ghost" style={{ marginTop: 28, fontSize: 13 }}
                  onClick={() => { setSubmitted(false); setCalling(false); setName(''); setPhone(''); setUseCase('') }}>
                  Try again
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <p style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.65, marginBottom: 36 }}>
                  Receive a live call from our AI agent and discover how it handles real conversations.
                </p>

                <div style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>Use Case</label>
                  <select value={useCase} onChange={e => setUseCase(e.target.value)}
                    style={{ ...inputStyle, cursor: 'pointer', appearance: 'none' }}
                    onFocus={e => (e.currentTarget.style.borderColor = '#555')}
                    onBlur={e => (e.currentTarget.style.borderColor = 'var(--borderl)')}
                  >
                    <option value="" disabled style={{ background: '#111' }}>Select your use case</option>
                    {useCaseOptions.map(u => <option key={u} value={u} style={{ background: '#111' }}>{u}</option>)}
                  </select>
                </div>

                <div style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>Name</label>
                  <input type="text" placeholder="Your name" value={name}
                    onChange={e => setName(e.target.value)}
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = '#555')}
                    onBlur={e => (e.currentTarget.style.borderColor = 'var(--borderl)')}
                  />
                </div>

                <div style={{ marginBottom: 40 }}>
                  <label style={labelStyle}>Phone Number</label>
                  <input type="tel" placeholder="+1 555 123 4567" value={phone}
                    onChange={e => setPhone(e.target.value)}
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = '#555')}
                    onBlur={e => (e.currentTarget.style.borderColor = 'var(--borderl)')}
                  />
                </div>

                <button type="submit" className="lp-btn-primary" style={{
                  padding: '14px 32px', fontSize: 14,
                  opacity: (!useCase || !name || !phone) ? 0.45 : 1,
                  cursor: (!useCase || !name || !phone) ? 'not-allowed' : 'pointer',
                }}>
                  {calling ? 'Connecting…' : 'Get a call'}
                </button>
                <div style={{ marginTop: 14, fontSize: 12, color: 'var(--text3)' }}>
                  This call uses our AI voice technology. Standard call rates may apply.
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
