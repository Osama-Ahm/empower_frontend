export function FinalCTASection() {
  return (
    <section style={{ padding: '120px 0', background: 'var(--bg2)' }}>
      <div className="lp-inner" style={{ textAlign: 'center' }}>
        <div className="reveal" style={{
          maxWidth: 640, margin: '0 auto',
          padding: '80px 60px',
          background: 'var(--surface)',
          border: '1px solid rgba(45,212,191,0.2)',
          borderRadius: 28,
          boxShadow: '0 0 60px rgba(45,212,191,0.06)',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)',
            width: 300, height: 300, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(45,212,191,0.08) 0%, rgba(167,139,250,0.04) 50%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <h2 style={{
            fontFamily: 'var(--fh)', fontSize: 'clamp(30px, 4vw, 48px)',
            fontWeight: 800, letterSpacing: '-0.035em', marginBottom: 16, lineHeight: 1.1,
          }}>Start building your<br />voice AI operation</h2>
          <p style={{ fontSize: 16, color: 'var(--text2)', marginBottom: 40, lineHeight: 1.65 }}>
            14-day free trial. No credit card required.<br />
            Our team handles onboarding — you're live in 24 hours.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="lp-btn-primary" style={{ padding: '15px 36px', fontSize: 15, boxShadow: '0 0 50px rgba(255,255,255,0.15)' }}>
              Start Free Trial
            </button>
            <button className="lp-btn-ghost" style={{ padding: '15px 36px', fontSize: 15 }}>
              Book a Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
