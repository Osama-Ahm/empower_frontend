'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { GradientText } from '@/components/shared/GradientText'
import { USE_CASES_DATA, USE_CASE_TABS } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function UseCasesSection() {
  const [activeTab, setActiveTab] = useState(USE_CASE_TABS[0])
  const activeCase = USE_CASES_DATA[activeTab]

  return (
    <SectionWrapper id="use-cases" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="text-center mb-10"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}>
            <GradientText className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">
              Use Cases
            </GradientText>
          </motion.div>
          <motion.h2
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-[clamp(2rem,4vw,3rem)] font-extrabold text-text-primary"
          >
            Built for Every Industry
          </motion.h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 overflow-x-auto scrollbar-hide">
          {USE_CASE_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap',
                activeTab === tab
                  ? 'bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] text-white'
                  : 'border border-border-subtle text-text-secondary hover:border-border-accent hover:text-text-primary'
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            {/* Left - Content */}
            <div>
              <h3 className="text-3xl font-extrabold text-text-primary mb-6">
                {activeCase.headline}
              </h3>
              <ul className="space-y-4 mb-8">
                {activeCase.bullets.map((bullet, index) => (
                  <motion.li
                    key={bullet}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle size={20} className="text-accent-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary leading-relaxed">{bullet}</span>
                  </motion.li>
                ))}
              </ul>
              <a
                href="#"
                className="inline-flex items-center text-sm font-medium"
              >
                <GradientText className="hover:underline">
                  Learn more &rarr;
                </GradientText>
              </a>
            </div>

            {/* Right - Mock Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-accent-secondary" />
                <span className="text-xs font-medium text-accent-secondary">Live Result</span>
              </div>
              
              <h4 className="text-lg font-bold text-text-primary mb-4">
                {activeCase.mockData.title}
              </h4>

              <div className="space-y-3">
                {activeCase.mockData.details.map((detail, index) => (
                  <motion.div
                    key={detail}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                    className="flex items-center justify-between py-2 border-b border-border-subtle last:border-0"
                  >
                    <span className="text-sm text-text-secondary">{detail}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionWrapper>
  )
}
