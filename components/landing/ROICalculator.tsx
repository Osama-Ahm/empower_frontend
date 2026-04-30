'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { AnimatedCounter } from '@/components/shared/AnimatedCounter'
import { GradientText } from '@/components/shared/GradientText'
import { SectionWrapper } from '@/components/shared/SectionWrapper'

interface SliderInputProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
  format?: (value: number) => string
}

function SliderInput({ label, value, min, max, step, onChange, format }: SliderInputProps) {
  const percentage = ((value - min) / (max - min)) * 100
  const displayValue = format ? format(value) : value.toString()

  return (
    <div>
      <label className="text-sm font-semibold text-text-secondary mb-2 block">
        {label}
      </label>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-1"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          style={{
            background: `linear-gradient(to right, #5B5FEF 0%, #00D9A5 ${percentage}%, var(--bg-surface) ${percentage}%)`,
          }}
        />
      </div>
      <GradientText className="text-2xl font-extrabold mt-3 block">
        {displayValue}
      </GradientText>
    </div>
  )
}

export function ROICalculator() {
  const [callsPerMonth, setCallsPerMonth] = useState(1000)
  const [avgDuration, setAvgDuration] = useState(5)
  const [humanCostPerHour, setHumanCostPerHour] = useState(25)

  const calculations = useMemo(() => {
    const totalMinutes = callsPerMonth * avgDuration
    const humanCost = (totalMinutes / 60) * humanCostPerHour

    // Growth plan pricing: $299 base + $0.17/min for minutes over 2000
    const includedMinutes = 2000
    const overageRate = 0.17
    const baseCost = 299
    const overageMinutes = Math.max(0, totalMinutes - includedMinutes)
    const platformCost = baseCost + (overageMinutes * overageRate)

    const savings = Math.max(0, humanCost - platformCost)
    const savingsPercent = humanCost > 0 ? (savings / humanCost) * 100 : 0

    return {
      humanCost: Math.round(humanCost),
      platformCost: Math.round(platformCost),
      savings: Math.round(savings),
      savingsPercent: Math.round(savingsPercent),
    }
  }, [callsPerMonth, avgDuration, humanCostPerHour])

  return (
    <SectionWrapper className="py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="glass-card p-8 md:p-10"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h3 className="text-[1.75rem] font-extrabold text-text-primary mb-2">
              Calculate Your ROI
            </h3>
            <p className="text-text-secondary">
              See how much you save replacing human agents with AI
            </p>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            <SliderInput
              label="Calls per Month"
              value={callsPerMonth}
              min={100}
              max={10000}
              step={50}
              onChange={setCallsPerMonth}
              format={(v) => v.toLocaleString()}
            />
            <SliderInput
              label="Avg Call Duration (min)"
              value={avgDuration}
              min={1}
              max={15}
              step={1}
              onChange={setAvgDuration}
              format={(v) => `${v} min`}
            />
            <SliderInput
              label="Human Agent Cost ($/hr)"
              value={humanCostPerHour}
              min={15}
              max={100}
              step={5}
              onChange={setHumanCostPerHour}
              format={(v) => `$${v}/hr`}
            />
          </div>

          {/* Results */}
          <div className="border-t border-border-subtle pt-10">
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
              {/* Human Cost */}
              <div className="text-center">
                <p className="text-sm text-text-secondary mb-1">Estimated Human Cost</p>
                <div className="text-2xl md:text-3xl font-extrabold text-accent-danger">
                  $<AnimatedCounter value={calculations.humanCost} />
                </div>
              </div>

              {/* Platform Cost */}
              <div className="text-center">
                <p className="text-sm text-text-secondary mb-1">Your Cost on Growth Plan</p>
                <div className="text-2xl md:text-3xl font-extrabold text-accent-secondary">
                  $<AnimatedCounter value={calculations.platformCost} />
                </div>
              </div>

              {/* Savings */}
              <div className="text-center">
                <p className="text-sm text-text-secondary mb-1">Monthly Savings</p>
                <motion.div
                  key={calculations.savings}
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  className="text-4xl md:text-5xl font-black"
                >
                  <GradientText>
                    $<AnimatedCounter value={calculations.savings} />
                  </GradientText>
                </motion.div>
              </div>

              {/* Savings Percent */}
              <div className="text-center">
                <p className="text-sm text-text-secondary mb-1">Savings Rate</p>
                <div className="text-xl md:text-2xl font-bold text-accent-secondary">
                  <AnimatedCounter value={calculations.savingsPercent} suffix="% reduction" />
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-8">
              <a href="#pricing" className="text-sm font-medium">
                <GradientText className="hover:underline">
                  Start saving on the Growth plan &rarr;
                </GradientText>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
