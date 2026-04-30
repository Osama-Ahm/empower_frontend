'use client'

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface GlowCardProps {
  children: React.ReactNode
  className?: string
  accentColor?: string
  hoverLift?: boolean
}

export function GlowCard({ 
  children, 
  className,
  accentColor = '#5B5FEF',
  hoverLift = true,
}: GlowCardProps) {
  return (
    <motion.div 
      className={cn(
        'bg-bg-surface border border-border-subtle rounded-[16px] p-7 transition-all duration-300',
        className
      )}
      whileHover={hoverLift ? {
        y: -6,
        borderColor: accentColor,
        boxShadow: `0 0 30px ${accentColor}40`,
      } : undefined}
      style={{
        ['--accent-color' as string]: accentColor,
      }}
    >
      {children}
    </motion.div>
  )
}
