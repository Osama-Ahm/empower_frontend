'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, PhoneOff } from 'lucide-react'
import { WaveformVisualizer } from '@/components/shared/WaveformVisualizer'
import { GradientText } from '@/components/shared/GradientText'
import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { DEMO_TRANSCRIPT } from '@/lib/constants'

function TypewriterText({ text, onComplete }: { text: string; onComplete?: () => void }) {
  const [displayText, setDisplayText] = useState('')
  const indexRef = useRef(0)

  useEffect(() => {
    indexRef.current = 0
    setDisplayText('')
    
    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayText(text.slice(0, indexRef.current + 1))
        indexRef.current++
      } else {
        clearInterval(interval)
        onComplete?.()
      }
    }, 30)

    return () => clearInterval(interval)
  }, [text, onComplete])

  return <span>{displayText}</span>
}

export function DemoAgentSection() {
  const [isActive, setIsActive] = useState(false)
  const [currentLine, setCurrentLine] = useState(0)
  const [transcript, setTranscript] = useState<typeof DEMO_TRANSCRIPT>([])
  const [isTyping, setIsTyping] = useState(false)
  const transcriptRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isActive) {
      setTranscript([])
      setCurrentLine(0)
      return
    }

    if (currentLine < DEMO_TRANSCRIPT.length && !isTyping) {
      setIsTyping(true)
      setTranscript(prev => [...prev, DEMO_TRANSCRIPT[currentLine]])
    }
  }, [isActive, currentLine, isTyping])

  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight
    }
  }, [transcript])

  const handleLineComplete = () => {
    setIsTyping(false)
    setTimeout(() => {
      if (currentLine < DEMO_TRANSCRIPT.length - 1) {
        setCurrentLine(prev => prev + 1)
      }
    }, 800)
  }

  const handleToggle = () => {
    // TODO: Connect to Retell WebRTC SDK for real voice interaction
    if (isActive) {
      setIsActive(false)
    } else {
      setIsActive(true)
    }
  }

  return (
    <SectionWrapper id="demo" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border-accent bg-[rgba(91,95,239,0.08)] mb-6"
        >
          <span className="text-xs tracking-[0.05em] text-text-secondary">
            Try It Live
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-[2.5rem] font-extrabold text-text-primary mb-4"
        >
          Talk to Our AI Agent
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-text-secondary mb-10"
        >
          No account needed. Experience real latency, real voice quality, real conversation.
        </motion.p>

        {/* Demo Widget */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="glass-card p-8 md:p-10 shadow-[0_0_40px_rgba(91,95,239,0.35)]"
        >
          {/* Status Bar */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-secondary animate-pulse" />
              <span className="text-sm font-medium text-accent-secondary">Live</span>
            </div>
            <div className="flex items-center gap-2">
              {['< 800ms', 'ElevenLabs Voice', 'Retell AI'].map((pill) => (
                <span
                  key={pill}
                  className="text-[11px] px-2 py-0.5 rounded-full border border-border-subtle text-text-secondary"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* Waveform */}
          <div className="mb-8">
            <WaveformVisualizer isActive={isActive} color="#5B5FEF" />
          </div>

          {/* Call Button */}
          <div className="flex flex-col items-center mb-6">
            <motion.button
              onClick={handleToggle}
              className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 ${
                isActive 
                  ? 'bg-gradient-to-br from-red-500 to-red-600 animate-pulse' 
                  : 'bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] shadow-[0_0_40px_rgba(91,95,239,0.35)]'
              }`}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              aria-label={isActive ? 'End demo call' : 'Start voice demo'}
              aria-pressed={isActive}
            >
              {isActive ? (
                <PhoneOff size={28} className="text-white" />
              ) : (
                <Mic size={28} className="text-white" />
              )}
            </motion.button>
            <p className="text-sm text-text-muted mt-3">
              {isActive ? 'Click to end demo' : 'Click to start demo'}
            </p>
          </div>

          {/* Transcript Panel */}
          <AnimatePresence>
            {isActive && transcript.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div
                  ref={transcriptRef}
                  className="max-h-40 overflow-y-auto bg-bg-base/50 rounded-lg p-4 text-left space-y-3"
                >
                  {transcript.map((line, i) => (
                    <div key={i} className="text-sm">
                      <span
                        className={`font-semibold ${
                          line.speaker === 'Agent' ? 'text-accent-primary' : 'text-text-primary'
                        }`}
                      >
                        {line.speaker}:
                      </span>{' '}
                      <span className="text-text-secondary">
                        {i === transcript.length - 1 ? (
                          <TypewriterText text={line.text} onComplete={handleLineComplete} />
                        ) : (
                          line.text
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Rate Limit Note */}
          <p className="text-xs text-text-muted mt-6 text-center">
            1 demo call per hour &middot; No account required
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
          }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mt-10"
        >
          {[
            { value: '< 800ms', label: 'Response Latency' },
            { value: '30+', label: 'Languages' },
            { value: '99.9%', label: 'Uptime' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
              className="text-center"
            >
              <GradientText className="text-2xl md:text-3xl font-bold">
                {stat.value}
              </GradientText>
              <p className="text-sm text-text-secondary mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
