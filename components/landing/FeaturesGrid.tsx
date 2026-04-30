'use client'

import { motion } from 'framer-motion'
import { GlowCard } from '@/components/shared/GlowCard'
import { GradientText } from '@/components/shared/GradientText'
import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { FEATURES_DATA } from '@/lib/constants'

export function FeaturesGrid() {
  return (
    <SectionWrapper id="features" className="py-24 px-6 relative overflow-hidden">
      {/* Drifting dot-grid background */}
      <div
        className="absolute inset-0 pointer-events-none animate-dot-grid"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.028) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="text-center mb-16"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}>
            <GradientText className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">
              Capabilities
            </GradientText>
          </motion.div>
          <motion.h2
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold text-text-primary mb-4"
          >
            Everything Your Business Needs
          </motion.h2>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="text-text-secondary max-w-xl mx-auto"
          >
            A complete AI voice platform to handle calls, qualify leads, and grow your business.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.08 },
            },
          }}
        >
          {FEATURES_DATA.map((feature) => (
            <motion.div
              key={feature.title}
              variants={{
                hidden: { opacity: 0, y: 45, scale: 0.94 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] } },
              }}
            >
              <GlowCard accentColor={feature.accent} className="h-full">
                {/* Icon */}
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${feature.accent}15` }}
                >
                  <feature.icon size={22} style={{ color: feature.accent }} />
                </div>

                {/* Title */}
                <h3 className="font-bold text-[17px] text-text-primary mb-2">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed text-text-secondary mb-4">
                  {feature.description}
                </p>

                {/* Stat Badge */}
                <span
                  className="inline-flex text-xs px-2.5 py-1 rounded-full"
                  style={{ 
                    backgroundColor: `${feature.accent}10`,
                    color: feature.accent,
                  }}
                >
                  {feature.stat}
                </span>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
