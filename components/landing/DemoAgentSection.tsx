'use client'

import { useState } from 'react'

function WaveformBars({ active, speaking }: { active: boolean; speaking: boolean }) {
  const bars = Array.from({ length: 5 });
  return (
    <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 60, justifyContent: 'center' }}>
      {bars.map((_, i) => (
        <div key={i} style={{
          width: 6, height: active ? (speaking ? 40 : 20 + Math.random() * 20) : 8,
          borderRadius: 3,
          background: active
            ? `linear-gradient(to top, #06B6D4, ${speaking ? '#EC4899' : '#06B6D4'})`
            : '#444',
          animation: active ? `waveform 0.4s ease-in-out ${i * 0.08}s infinite` : 'none',
          transition: 'all 0.2s',
        }} />
      ))}
    </div>
  );
}

function InteractiveOrb({ active, speaking }: { active: boolean; speaking: boolean }) {
  return (
    <div style={{ position: 'relative', width: 240, height: 240, margin: '0 auto' }}>
      {active && [1, 2, 3].map(i => (
        <div key={i} style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          border: '2px solid',
          borderColor: speaking ? 'rgba(236,72,153,0.4)' : 'rgba(6,182,212,0.4)',
          animation: `orbRing ${2 - i * 0.3}s ease-out infinite`,
        }} />
      ))}
      <div style={{
        width: '100%', height: '100%', borderRadius: '50%',
        background: speaking
          ? 'radial-gradient(circle at 35% 35%, rgba(236,72,153,0.3) 0%, rgba(236,72,153,0.1) 40%, rgba(6,182,212,0.05) 70%, transparent 100%)'
          : 'radial-gradient(circle at 35% 35%, rgba(6,182,212,0.3) 0%, rgba(6,182,212,0.1) 40%, rgba(168,85,247,0.08) 70%, transparent 100%)',
        border: '2px solid',
        borderColor: speaking ? 'rgba(236,72,153,0.5)' : 'rgba(6,182,212,0.5)',
        boxShadow: speaking
          ? '0 0 80px rgba(236,72,153,0.3), 0 0 40px rgba(236,72,153,0.15), inset 0 0 50px rgba(236,72,153,0.1)'
          : '0 0 80px rgba(6,182,212,0.25), 0 0 40px rgba(168,85,247,0.1), inset 0 0 40px rgba(6,182,212,0.08)',
        transition: 'all 0.4s',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        animation: active ? 'orbPulse 2s ease-in-out infinite' : 'none',
      }}>
        <div style={{
          width: '65%', height: '65%', borderRadius: '50%',
          background: speaking
            ? 'radial-gradient(circle, rgba(236,72,153,0.4) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(6,182,212,0.3) 0%, transparent 70%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {active && (
            <div style={{ fontSize: 32 }}>
              {speaking ? '🎤' : '👂'}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function DemoAgentSection() {
  const [active, setActive] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [agentMessage, setAgentMessage] = useState('')
  const [listening, setListening] = useState(false)

  const handleStartDemo = async () => {
    setActive(true)
    setListening(true)
    setTranscript('')
    setAgentMessage('Hi there! How can I help you today?')
    
    // Simulate listening
    setTimeout(() => setListening(false), 2000)
    
    // Simulate agent response
    setTimeout(() => {
      setSpeaking(true)
      setTimeout(() => setSpeaking(false), 3000)
    }, 3000)
  }

  const handleReset = () => {
    setActive(false)
    setSpeaking(false)
    setTranscript('')
    setAgentMessage('')
    setListening(false)
  }

  return (
    <section style={{ padding: '100px 0', background: 'linear-gradient(135deg, rgba(6,182,212,0.1) 0%, rgba(236,72,153,0.05) 100%)', position: 'relative', overflow: 'hidden' }}>
      {/* Vignette gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, #080808 0%, transparent 35%, #050505 100%), radial-gradient(ellipse at center, rgba(6,182,212,0.08) 0%, rgba(6,182,212,0.04) 20%, transparent 80%)',
        pointerEvents: 'none',
      }} />
      {/* Gradient blobs */}
      <div style={{
        position: 'absolute', top: '-100px', right: '-100px', width: 400, height: 400,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 70%)',
        filter: 'blur(40px)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-80px', left: '-80px', width: 350, height: 350,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)',
        filter: 'blur(40px)', pointerEvents: 'none',
      }} />

      <div className="lp-inner" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p className="lp-label reveal" style={{ background: 'linear-gradient(135deg, #06B6D4, #EC4899)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Live Demo
          </p>
          <h2 className="lp-title reveal reveal-d1">Try our AI agent instantly</h2>
          <p className="lp-sub reveal reveal-d2" style={{ margin: '0 auto' }}>
            Click below and start talking to our AI agent directly. Experience real-time voice conversation.
          </p>
        </div>

        <div className="reveal reveal-d3" style={{
          maxWidth: 700, margin: '0 auto',
          background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
          border: '1px solid rgba(6,182,212,0.2)',
          borderRadius: 32, padding: '60px 48px',
          backdropFilter: 'blur(10px)',
          textAlign: 'center',
        }}>
          <InteractiveOrb active={active} speaking={speaking || listening} />

          {active && (
            <div style={{ marginTop: 48, minHeight: 80 }}>
              <WaveformBars active={active} speaking={speaking} />
              <div style={{ marginTop: 32 }}>
                {agentMessage && (
                  <p style={{
                    fontSize: 15, color: 'var(--text)', lineHeight: 1.6, marginBottom: 16,
                    padding: '16px 20px', borderRadius: 12,
                    background: 'rgba(6,182,212,0.1)', borderLeft: '3px solid #06B6D4',
                  }}>
                    <strong style={{ color: '#06B6D4' }}>Agent:</strong> {agentMessage}
                  </p>
                )}
                {transcript && (
                  <p style={{
                    fontSize: 14, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 16,
                    fontStyle: 'italic',
                  }}>
                    You: {transcript}
                  </p>
                )}
                {listening && (
                  <p style={{ fontSize: 13, color: '#06B6D4', animation: 'pulse 1.5s ease-in-out infinite' }}>
                    Listening...
                  </p>
                )}
              </div>
            </div>
          )}

          <div style={{ marginTop: active ? 40 : 24 }}>
            {!active ? (
              <button onClick={handleStartDemo} style={{
                padding: '16px 48px', fontSize: 15, fontWeight: 600,
                borderRadius: 100, border: 'none', cursor: 'pointer',
                background: 'linear-gradient(135deg, #06B6D4, #0891B2)',
                color: 'white', transition: 'all 0.3s',
                boxShadow: '0 0 30px rgba(6,182,212,0.4), 0 0 60px rgba(236,72,153,0.2)',
                fontFamily: 'var(--fb)',
                transform: 'translateY(0)',
              }}
              onMouseEnter={e => {
                (e.target as HTMLButtonElement).style.transform = 'translateY(-2px)';
                (e.target as HTMLButtonElement).style.boxShadow = '0 0 40px rgba(6,182,212,0.6), 0 0 80px rgba(236,72,153,0.3)';
              }}
              onMouseLeave={e => {
                (e.target as HTMLButtonElement).style.transform = 'translateY(0)';
                (e.target as HTMLButtonElement).style.boxShadow = '0 0 30px rgba(6,182,212,0.4), 0 0 60px rgba(236,72,153,0.2)';
              }}>
                Start Speaking
              </button>
            ) : (
              <button onClick={handleReset} style={{
                padding: '14px 40px', fontSize: 14, fontWeight: 500,
                borderRadius: 100, border: '2px solid rgba(236,72,153,0.5)', cursor: 'pointer',
                background: 'transparent', color: 'var(--text2)', transition: 'all 0.3s',
                fontFamily: 'var(--fb)',
              }}
              onMouseEnter={e => {
                (e.target as HTMLButtonElement).style.borderColor = '#EC4899';
                (e.target as HTMLButtonElement).style.color = '#EC4899';
              }}
              onMouseLeave={e => {
                (e.target as HTMLButtonElement).style.borderColor = 'rgba(236,72,153,0.5)';
                (e.target as HTMLButtonElement).style.color = 'var(--text2)';
              }}>
                Reset
              </button>
            )}
          </div>

        </div>
      </div>

      <style>{`
        @keyframes waveform {
          0%, 100% { height: 8px; opacity: 0.6; }
          50% { height: 40px; opacity: 1; }
        }
        @keyframes orbRing {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        @keyframes orbPulse {
          0%, 100% { filter: brightness(1); }
          50% { filter: brightness(1.2); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
      `}</style>
    </section>
  )
}
