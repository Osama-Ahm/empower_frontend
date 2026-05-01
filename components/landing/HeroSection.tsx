'use client'

import { useRef, useEffect } from 'react'

function WaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let animId: number
    let frame = 0

    const setSize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
    }
    setSize()
    window.addEventListener('resize', setSize)

    const waves = [
      { a: 72,  f: 0.0070, s: 0.50, ph: 0.0,  op: 0.72, lw: 2.0, bl: 28 },
      { a: 44,  f: 0.0110, s: 0.75, ph: 2.1,  op: 0.42, lw: 1.5, bl: 16 },
      { a: 105, f: 0.0042, s: 0.30, ph: 4.3,  op: 0.18, lw: 3.0, bl: 50 },
      { a: 34,  f: 0.0165, s: 1.05, ph: 1.0,  op: 0.52, lw: 1.0, bl: 10 },
      { a: 88,  f: 0.0058, s: 0.38, ph: 5.5,  op: 0.10, lw: 4.0, bl: 65 },
      { a: 22,  f: 0.0230, s: 1.40, ph: 3.3,  op: 0.30, lw: 1.0, bl: 7  },
    ]

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      const W = canvas.width / dpr
      const H = canvas.height / dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)

      const t = frame * 0.016
      const cy = H * 0.5

      waves.forEach(w => {
        ctx.save()
        ctx.beginPath()
        ctx.strokeStyle = `rgba(255,255,255,${w.op})`
        ctx.lineWidth = w.lw
        ctx.shadowBlur = w.bl
        ctx.shadowColor = `rgba(255,255,255,${w.op * 0.75})`

        for (let x = 0; x <= W; x += 1.5) {
          const env = Math.pow(Math.sin(Math.PI * x / W), 0.6)
          const y = cy + w.a * env
            * Math.sin(x * w.f + t * w.s + w.ph)
            * (0.65 + 0.35 * Math.sin(x * w.f * 0.38 + t * w.s * 0.55 + w.ph * 0.8))
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
        }
        ctx.stroke()
        ctx.restore()
      })

      frame++
      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', setSize)
    }
  }, [])

  return (
    <canvas ref={canvasRef} style={{
      position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.85,
    }} />
  )
}

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let animId: number

    const setSize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    setSize()
    window.addEventListener('resize', setSize)

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.3,
      op: Math.random() * 0.18 + 0.04,
      dx: (Math.random() - 0.5) * 0.22,
      dy: -(Math.random() * 0.3 + 0.08),
      pulse: Math.random() * Math.PI * 2,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.dx
        p.y += p.dy
        p.pulse += 0.018
        if (p.y < -4) { p.y = canvas.height + 4; p.x = Math.random() * canvas.width }
        if (p.x < -4) p.x = canvas.width + 4
        if (p.x > canvas.width + 4) p.x = -4
        const opacity = p.op * (0.7 + 0.3 * Math.sin(p.pulse))
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${opacity})`
        ctx.fill()
      })
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', setSize)
    }
  }, [])

  return (
    <canvas ref={canvasRef} style={{
      position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none',
    }} />
  )
}

const trustItems = ['99.9% uptime SLA', '30+ languages', 'Enterprise security', 'GDPR compliant']

export function HeroSection() {
  return (
    <section id="hero" style={{
      position: 'relative', height: '100vh', minHeight: 720,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', background: 'var(--bg)',
    }}>
      <ParticleCanvas />
      <WaveCanvas />

      {/* turquoise ambient orb */}
      <div style={{
        position: 'absolute', top: '30%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 700, height: 700, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(45,212,191,0.055) 0%, rgba(167,139,250,0.03) 45%, transparent 65%)',
        animation: 'ambientShift 10s ease-in-out infinite',
        pointerEvents: 'none', zIndex: 0,
      }} />

      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'linear-gradient(to bottom, var(--bg) 0%, transparent 22%, transparent 58%, var(--bg) 100%)',
      }} />

      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 880, padding: '0 40px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          border: '1px solid var(--borderl)', borderRadius: 100,
          padding: '6px 16px', marginBottom: 40,
          fontSize: 12, color: 'var(--text2)',
          background: 'rgba(255,255,255,0.04)',
          animation: 'fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both',
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%', background: 'var(--lp-accent)',
            display: 'inline-block', boxShadow: '0 0 8px var(--lp-accent)',
            animation: 'subtlePulse 2.5s ease-in-out infinite',
          }} />
          5,000+ calls handled daily · 99.9% uptime
        </div>

        <h1 style={{
          fontFamily: 'var(--fh)', fontWeight: 800,
          fontSize: 'clamp(46px, 7.5vw, 92px)',
          lineHeight: 1.04, letterSpacing: '-0.042em',
          marginBottom: 28, color: 'var(--text)',
          animation: 'fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.25s both',
        }}>
          Turn Any Business Into<br />
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>an AI Voice Company</span>
        </h1>

        <p style={{
          fontSize: 'clamp(15px, 1.8vw, 19px)', color: 'var(--text2)',
          maxWidth: 540, margin: '0 auto 44px', lineHeight: 1.7, fontWeight: 400,
          animation: 'fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.4s both',
        }}>
          Deploy intelligent voice agents under your own brand — available 24/7,
          fluent in 30+ languages, with zero technical overhead.
        </p>

        <div style={{
          display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 64, flexWrap: 'wrap',
          animation: 'fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.55s both',
        }}>
          <button className="lp-btn-primary" style={{
            padding: '15px 34px', fontSize: 15,
            boxShadow: '0 0 40px rgba(45,212,191,0.25), 0 0 20px rgba(255,255,255,0.1)',
          }}>Start Free Trial</button>
          <button className="lp-btn-ghost" style={{ padding: '15px 34px', fontSize: 15 }}>
            Book a Demo →
          </button>
        </div>

        <div style={{
          display: 'flex', gap: 28, justifyContent: 'center', flexWrap: 'wrap',
          animation: 'fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.7s both',
        }}>
          {trustItems.map(t => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 7, color: 'var(--text3)', fontSize: 13 }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6L5 9L10 3" stroke="var(--lp-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {t}
            </div>
          ))}
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)',
        zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        color: 'var(--text3)', fontSize: 10, letterSpacing: '0.12em',
        animation: 'fadeIn 1.2s ease 1.1s both',
      }}>
        <span>SCROLL</span>
        <div style={{ width: 1, height: 36, background: 'linear-gradient(to bottom, var(--text3), transparent)' }} />
      </div>
    </section>
  )
}
