'use client'

import { motion } from 'framer-motion'
import { SectionWrapper } from '@/components/shared/SectionWrapper'

function SmallOrb() {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] opacity-60">
      {/* Core sphere */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80px] h-[80px] rounded-full animate-pulse"
        style={{
          background: 'radial-gradient(circle, rgba(91,95,239,0.8) 0%, rgba(0,217,165,0.3) 60%, transparent 100%)',
          boxShadow: '0 0 60px rgba(91,95,239,0.4)',
        }}
      />
      
      {/* Ring */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140px] h-[140px] rounded-full border border-[rgba(91,95,239,0.2)] animate-spin-slow"
      />
      
      {/* Outer ring */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] rounded-full border border-dashed border-[rgba(0,217,165,0.15)] animate-spin-slow-reverse"
      />
    </div>
  )
}

export function FinalCTASection() {
  return (
    <SectionWrapper className="py-32 px-6 text-center relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(91,95,239,0.12) 0%, transparent 100%)',
        }}
      />

      {/* Top gradient line */}
      <div 
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(to right, transparent, var(--accent-primary), var(--accent-secondary), transparent)',
        }}
      />

      {/* Background orb */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <SmallOrb />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[clamp(2rem,5vw,4rem)] font-black text-text-primary leading-tight mb-4"
        >
          Your AI Agent Is Ready.{' '}
          <span className="block sm:inline">Are You?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-text-secondary text-lg mb-10"
        >
          Join businesses saving thousands monthly with AI voice agents.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#pricing"
            className="px-10 py-4 text-base font-bold text-white rounded-full bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] hover:opacity-90 hover:shadow-[0_0_40px_rgba(91,95,239,0.35)] transition-all duration-200"
          >
            Start Free Trial
          </a>
          <a
            href="#"
            className="px-10 py-4 text-base font-semibold text-text-primary rounded-full border-2 border-border-accent hover:border-accent-primary hover:bg-[rgba(91,95,239,0.08)] hover:shadow-[0_0_40px_rgba(91,95,239,0.35)] transition-all duration-200"
          >
            Talk to Sales
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xs text-text-muted mt-6 tracking-wide"
        >
          No credit card required &middot; Setup in under 5 minutes &middot; Cancel anytime
        </motion.p>
      </div>
    </SectionWrapper>
  )
}
