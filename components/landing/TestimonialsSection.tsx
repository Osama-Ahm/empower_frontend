'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { TESTIMONIALS_DATA } from '@/lib/constants'

export function TestimonialsSection() {
  return (
    <SectionWrapper className="py-20 px-6 relative overflow-hidden">
      {/* Drifting horizontal scanlines */}
      <div
        className="absolute inset-0 pointer-events-none animate-scanlines"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            rgba(255,255,255,0.018) 0px,
            rgba(255,255,255,0.018) 1px,
            transparent 1px,
            transparent 24px
          )`,
          backgroundSize: '100% 48px',
        }}
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center text-[clamp(2rem,4vw,3rem)] font-extrabold text-text-primary mb-12"
        >
          What Our Clients Say
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.13 } } }}
        >
          {TESTIMONIALS_DATA.map((testimonial) => (
            <motion.div
              key={testimonial.author}
              variants={{
                hidden: { opacity: 0, y: 45, scale: 0.94 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] } },
              }}
              className="glass-card p-8"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-accent-warning text-accent-warning"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-[15px] italic text-text-secondary leading-[1.7] mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                {/* Avatar placeholder */}
                <div className="w-10 h-10 rounded-full bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] flex items-center justify-center text-white font-bold text-sm">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-sm text-text-primary">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-text-muted">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
