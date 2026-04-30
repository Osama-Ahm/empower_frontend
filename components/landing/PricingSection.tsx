'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, X } from 'lucide-react'
import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { GradientText } from '@/components/shared/GradientText'
import { PLANS_DATA } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface PricingToggleProps {
  isAnnual: boolean
  onChange: (value: boolean) => void
}

function PricingToggle({ isAnnual, onChange }: PricingToggleProps) {
  return (
    <div className="flex items-center justify-center gap-2 mb-12">
      <div className="inline-flex items-center rounded-full p-1 bg-bg-surface border border-border-subtle">
        <button
          onClick={() => onChange(false)}
          className={cn(
            'px-4 py-2 text-sm font-medium rounded-full transition-all duration-200',
            !isAnnual 
              ? 'bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] text-white' 
              : 'text-text-secondary hover:text-text-primary'
          )}
        >
          Monthly
        </button>
        <button
          onClick={() => onChange(true)}
          className={cn(
            'px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 flex items-center gap-2',
            isAnnual 
              ? 'bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] text-white' 
              : 'text-text-secondary hover:text-text-primary'
          )}
        >
          Annual
          {!isAnnual && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-accent-secondary/20 text-accent-secondary">
              Save 20%
            </span>
          )}
        </button>
      </div>
    </div>
  )
}

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false)

  return (
    <SectionWrapper id="pricing" className="py-24 px-6 relative overflow-hidden">
      {/* Scrolling diagonal-line background */}
      <div
        className="absolute inset-0 pointer-events-none animate-diag-lines"
        style={{
          backgroundImage: `repeating-linear-gradient(
            135deg,
            rgba(91,95,239,0.04) 0px,
            rgba(91,95,239,0.04) 1px,
            transparent 1px,
            transparent 28px
          )`,
          backgroundSize: '56px 56px',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="text-center mb-8"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}>
            <GradientText className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">
              Pricing
            </GradientText>
          </motion.div>
          <motion.h2
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-[clamp(2rem,4vw,3rem)] font-extrabold text-text-primary mb-4"
          >
            Transparent, Scalable Pricing
          </motion.h2>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="text-text-secondary max-w-xl mx-auto"
          >
            Start with what you need. Add on as you grow. Cancel anytime.
          </motion.p>
        </motion.div>

        {/* Toggle */}
        <PricingToggle isAnnual={isAnnual} onChange={setIsAnnual} />

        {/* Pricing Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {PLANS_DATA.map((plan) => (
            <motion.div
              key={plan.name}
              className="relative"
              variants={{
                hidden: { opacity: 0, y: 45, scale: 0.94 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] } },
              }}
            >
              {/* Most Popular Badge */}
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                  <span className="px-3 py-1 text-[11px] font-bold text-white rounded-full bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)]">
                    Most Popular
                  </span>
                </div>
              )}

              <div
                className={cn(
                  'h-full bg-bg-surface border rounded-[16px] p-8 transition-all duration-300',
                  plan.highlighted 
                    ? 'border-accent-primary shadow-[0_0_40px_rgba(91,95,239,0.35)]' 
                    : 'border-border-subtle hover:border-border-accent'
                )}
              >
                {/* Plan Name */}
                <h3 className="font-extrabold text-xl text-text-primary mb-2">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mb-2">
                  {plan.monthlyPrice !== null ? (
                    <>
                      {isAnnual && (
                        <span className="text-sm text-text-muted line-through mr-2">
                          ${plan.monthlyPrice}
                        </span>
                      )}
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={isAnnual ? 'annual' : 'monthly'}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="inline-block"
                        >
                          <span className="text-5xl font-black text-text-primary">
                            ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                          </span>
                          <span className="text-text-secondary text-sm">/mo</span>
                        </motion.span>
                      </AnimatePresence>
                    </>
                  ) : (
                    <span className="text-3xl font-black text-text-primary">Custom</span>
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-text-secondary mb-6">
                  {plan.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature.text} className="flex items-start gap-2">
                      {feature.included ? (
                        <CheckCircle size={16} className="text-accent-secondary mt-0.5 flex-shrink-0" />
                      ) : (
                        <X size={16} className="text-text-muted mt-0.5 flex-shrink-0" />
                      )}
                      <span className={cn(
                        'text-sm',
                        feature.included ? 'text-text-secondary' : 'text-text-muted'
                      )}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={cn(
                    'w-full py-3 rounded-full font-bold text-sm transition-all duration-200',
                    plan.highlighted
                      ? 'bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] text-white hover:opacity-90 hover:shadow-[0_0_40px_rgba(91,95,239,0.35)]'
                      : 'border border-border-accent text-text-primary hover:border-accent-primary hover:shadow-[0_0_40px_rgba(91,95,239,0.35)]'
                  )}
                >
                  {plan.ctaText}
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
