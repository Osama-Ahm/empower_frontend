'use client'

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface KPICardProps {
  icon: LucideIcon
  label: string
  value: string
  delta?: string
  deltaPositive?: boolean
  color?: string
  index?: number
  className?: string
}

export function KPICard({ icon: Icon, label, value, delta, deltaPositive, color = '#5B5FEF', index = 0, className }: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn('bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow', className)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}15` }}>
          <Icon size={20} style={{ color }} />
        </div>
        {delta && (
          <span className={cn('inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full',
            deltaPositive ? 'text-emerald-700 bg-emerald-50' : 'text-red-600 bg-red-50'
          )}>
            {deltaPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {delta}
          </span>
        )}
      </div>
      <p className="text-xs font-semibold text-slate-500 tracking-wide uppercase mb-1">{label}</p>
      <p className="text-[2rem] font-black text-slate-900 leading-none">{value}</p>
    </motion.div>
  )
}
