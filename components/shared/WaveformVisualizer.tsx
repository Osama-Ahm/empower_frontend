'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface WaveformVisualizerProps {
  isActive?: boolean
  color?: string
  className?: string
}

export function WaveformVisualizer({ 
  isActive = false, 
  color = '#5B5FEF',
  className,
}: WaveformVisualizerProps) {
  const [amplitudes, setAmplitudes] = useState<number[]>(Array(40).fill(0.3))

  useEffect(() => {
    if (!isActive) {
      // Idle state: gentle oscillation
      const interval = setInterval(() => {
        setAmplitudes(prev => prev.map((_, i) => 
          0.2 + Math.sin(Date.now() / 1000 + i * 0.3) * 0.15
        ))
      }, 100)
      return () => clearInterval(interval)
    } else {
      // Active state: more dynamic
      const interval = setInterval(() => {
        setAmplitudes(prev => prev.map(() => 
          0.3 + Math.random() * 0.7
        ))
      }, 50)
      return () => clearInterval(interval)
    }
  }, [isActive])

  return (
    <div className={cn('flex items-center justify-center gap-0.5 h-[60px]', className)}>
      {amplitudes.map((amplitude, i) => (
        <motion.div
          key={i}
          className="w-1 rounded-full"
          style={{ backgroundColor: color }}
          animate={{
            height: `${amplitude * 50}px`,
            opacity: isActive ? 0.8 : 0.4,
          }}
          transition={{
            duration: isActive ? 0.05 : 0.3,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  )
}
