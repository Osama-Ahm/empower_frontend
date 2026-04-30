'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { ADDONS_DATA } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function AddOnsStrip() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return
    setIsDragging(true)
    setStartX(e.pageX - scrollRef.current.offsetLeft)
    setScrollLeft(scrollRef.current.scrollLeft)
  }

  const handleMouseUp = () => setIsDragging(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return
    e.preventDefault()
    const x = e.pageX - scrollRef.current.offsetLeft
    const walk = (x - startX) * 1.5
    scrollRef.current.scrollLeft = scrollLeft - walk
  }

  return (
    <SectionWrapper className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <h3 className="text-2xl md:text-3xl font-bold text-text-primary mb-3">
            Extend Your Platform
          </h3>
          <p className="text-text-secondary text-sm md:text-base max-w-md mx-auto">
            Customize your setup with powerful add-ons, billed monthly.
          </p>
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-4">
          {ADDONS_DATA.map((addon, index) => (
            <motion.div
              key={addon.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className={cn(
                'relative p-5 bg-bg-surface border border-border-subtle rounded-xl',
                'hover:border-accent-primary/40 hover:shadow-[0_0_20px_rgba(91,95,239,0.1)] transition-all duration-200',
                addon.comingSoon && 'opacity-50'
              )}
            >
              {addon.comingSoon && (
                <span className="absolute top-3 right-3 text-[10px] px-2 py-0.5 rounded-full bg-accent-warning/20 text-accent-warning font-medium">
                  Coming Soon
                </span>
              )}
              <addon.icon size={28} className="text-accent-primary mb-4" />
              <p className="font-bold text-sm text-text-primary mb-1.5">{addon.name}</p>
              <p className="text-[13px] text-text-secondary">{addon.price}</p>
            </motion.div>
          ))}
        </div>

        {/* Mobile drag-scroll strip */}
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onMouseMove={handleMouseMove}
          className={cn(
            'md:hidden flex gap-3 overflow-x-auto scrollbar-hide pb-3 select-none -mx-6 px-6',
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          )}
        >
          {ADDONS_DATA.map((addon, index) => (
            <motion.div
              key={addon.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={cn(
                'flex-shrink-0 w-[155px] p-4 bg-bg-surface border border-border-subtle rounded-xl relative',
                addon.comingSoon && 'opacity-50'
              )}
            >
              {addon.comingSoon && (
                <span className="absolute top-2 right-2 text-[9px] px-1.5 py-0.5 rounded-full bg-accent-warning/20 text-accent-warning font-medium">
                  Soon
                </span>
              )}
              <addon.icon size={24} className="text-accent-primary mb-3" />
              <p className="font-bold text-xs text-text-primary mb-1">{addon.name}</p>
              <p className="text-[11px] text-text-secondary">{addon.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
