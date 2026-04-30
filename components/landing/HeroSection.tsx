'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useParticleCanvas } from '@/hooks/useParticleCanvas'
import { TRUST_COMPANIES } from '@/lib/constants'

function HeroOrb() {
  return (
    <div className="relative w-[300px] h-[300px] md:w-[480px] md:h-[480px]">
      {/* Core sphere */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] md:w-[200px] md:h-[200px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(91,95,239,0.9) 0%, rgba(0,217,165,0.4) 60%, transparent 100%)',
          boxShadow: '0 0 80px rgba(91,95,239,0.6)',
        }}
      />
      
      {/* Ring 1 */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[170px] h-[170px] md:w-[280px] md:h-[280px] rounded-full border-[1.5px] border-[rgba(91,95,239,0.3)] animate-spin-slow"
      />
      
      {/* Ring 2 */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] md:w-[360px] md:h-[360px] rounded-full border border-[rgba(0,217,165,0.2)] animate-spin-slow-reverse"
      />
      
      {/* Ring 3 */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[270px] h-[270px] md:w-[440px] md:h-[440px] rounded-full border border-dashed border-[rgba(91,95,239,0.12)] animate-spin-slower"
      />
      
      {/* Pulse waves */}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] md:w-[200px] md:h-[200px] rounded-full border border-[rgba(91,95,239,0.4)] animate-pulse-ring"
          style={{
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}
    </div>
  )
}

function TrustMarquee() {
  return (
    <div className="relative overflow-hidden w-full max-w-2xl mx-auto">
      <div className="flex animate-marquee">
        {[...TRUST_COMPANIES, ...TRUST_COMPANIES].map((company, i) => (
          <span
            key={i}
            className="mx-6 text-sm font-semibold text-white/30 whitespace-nowrap"
          >
            {company}
          </span>
        ))}
      </div>
    </div>
  )
}

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useParticleCanvas(canvasRef)

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Particle Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 pt-20 pb-12">
        {/* Orb - Desktop positioned right, Mobile centered below */}
        <div className="hidden md:block absolute right-[8%] top-1/2 -translate-y-1/2">
          <HeroOrb />
        </div>

        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          {/* Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border-accent bg-[rgba(91,95,239,0.08)] mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-accent-secondary animate-pulse" />
            <span className="text-xs tracking-[0.05em] text-text-secondary">
              Powered by Retell AI &middot; ElevenLabs Voices
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[1.05] tracking-[-0.03em]"
          >
            <span className="text-text-primary">Your AI Voice Agent.</span>
            <br />
            <span 
              className="bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] bg-clip-text text-transparent"
              style={{ textShadow: '0 0 40px rgba(91,95,239,0.3)' }}
            >
              Always On.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="mt-6 text-lg leading-[1.65] text-text-secondary max-w-[560px]"
          >
            Deploy AI voice agents that handle every inbound call, qualify leads, book 
            appointments, and run outbound campaigns — 24/7, in 30+ languages. Under your brand.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-8"
          >
            <a
              href="#pricing"
              className="relative px-8 py-3.5 text-base font-bold text-white rounded-full bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(91,95,239,0.35)] transition-all duration-200 overflow-hidden group"
            >
              <span className="relative z-10">Start Free Trial</span>
              <span className="absolute inset-0 bg-[linear-gradient(30deg,transparent_30%,rgba(255,255,255,0.3)_50%,transparent_70%)] translate-x-[-100%] group-hover:animate-shimmer" />
            </a>
            <a
              href="#demo"
              className="px-8 py-3.5 text-base font-semibold text-text-primary rounded-full border-2 border-border-accent hover:border-accent-primary hover:bg-[rgba(91,95,239,0.08)] hover:shadow-[0_0_40px_rgba(91,95,239,0.35)] transition-all duration-200"
            >
              Book a Demo
            </a>
          </motion.div>

          {/* Mobile Orb */}
          <div className="md:hidden mt-12 scale-[0.6] origin-center">
            <HeroOrb />
          </div>

          {/* Trust Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 w-full"
          >
            <p className="text-xs text-text-muted mb-4">
              Trusted by agencies across 12+ industries
            </p>
            <TrustMarquee />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
