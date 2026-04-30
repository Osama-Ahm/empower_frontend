'use client'

import { motion } from 'framer-motion'
import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { GradientText } from '@/components/shared/GradientText'
import { HOW_IT_WORKS_STEPS } from '@/lib/constants'

function AnimatedConnector() {
  return (
    <div className="hidden lg:flex items-center justify-center flex-1 relative">
      <div className="w-full h-[2px] bg-border-subtle relative overflow-hidden">
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] shadow-[0_0_20px_rgba(91,95,239,0.6)]"
          animate={{
            x: ['0%', '100%'],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ left: -8 }}
        />
      </div>
    </div>
  )
}

export function HowItWorks() {
  return (
    <SectionWrapper className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="text-center mb-16"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}>
            <GradientText className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">
              The Process
            </GradientText>
          </motion.div>
          <motion.h2
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-[clamp(2rem,4vw,3rem)] font-extrabold text-text-primary"
          >
            Up and Running in Days, Not Months
          </motion.h2>
        </motion.div>

        {/* Steps */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-start gap-8 lg:gap-0">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <div key={step.number} className="contents">
              <motion.div
                className="flex-1 text-center lg:text-left"
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.18, ease: [0.21, 0.47, 0.32, 0.98] }}
              >
                {/* Step Number */}
                <GradientText className="text-6xl font-black opacity-60 mb-4 block">
                  {step.number}
                </GradientText>

                {/* Icon */}
                <div className="w-14 h-14 rounded-full bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] flex items-center justify-center mb-4 mx-auto lg:mx-0">
                  <step.icon size={24} className="text-white" />
                </div>

                {/* Title */}
                <h3 className="font-extrabold text-[22px] text-text-primary mb-2">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-[15px] text-text-secondary leading-relaxed max-w-[240px] mx-auto lg:mx-0">
                  {step.description}
                </p>

                {/* Mobile connector line */}
                {index < HOW_IT_WORKS_STEPS.length - 1 && (
                  <div className="lg:hidden w-px h-12 bg-border-subtle mx-auto mt-6 relative overflow-hidden">
                    <motion.div
                      className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] shadow-[0_0_20px_rgba(91,95,239,0.6)]"
                      animate={{
                        y: ['0%', '100%'],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{ top: -6 }}
                    />
                  </div>
                )}
              </motion.div>

              {/* Desktop Connector */}
              {index < HOW_IT_WORKS_STEPS.length - 1 && <AnimatedConnector />}
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
