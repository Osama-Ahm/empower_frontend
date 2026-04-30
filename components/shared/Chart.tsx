'use client'

import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart, ReferenceLine,
} from 'recharts'
import { formatDollars } from '@/lib/format'

const COLORS = ['#5B5FEF', '#00D9A5', '#8B5CF6', '#F59E0B', '#EF4444', '#06B6D4']

interface ChartProps {
  type: 'bar' | 'line' | 'pie' | 'area' | 'bar-multi'
  data: Record<string, unknown>[]
  dataKeys: Array<{ key: string; label: string; color?: string }>
  xKey?: string
  title?: string
  height?: number
  formatY?: (v: number) => string
  formatTooltip?: (v: number, name: string) => [string, string]
  className?: string
  referenceLine?: { y: number; label: string }
}

const defaultTooltipStyle = {
  backgroundColor: '#fff',
  border: '1px solid #E2E8F0',
  borderRadius: 8,
  fontSize: 12,
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.07)',
}

export function Chart({ type, data, dataKeys, xKey = 'month', title, height = 280, formatY, formatTooltip, className, referenceLine }: ChartProps) {
  const tickStyle = { fontSize: 11, fill: '#94A3B8' }

  const tooltipFormatter = formatTooltip ?? ((v: number, name: string) => [
    formatY ? formatY(v) : String(v), name
  ])

  if (type === 'pie') {
    return (
      <div className={className}>
        {title && <p className="text-sm font-semibold text-slate-700 mb-3">{title}</p>}
        <ResponsiveContainer width="100%" height={height}>
          <PieChart>
            <Pie data={data} dataKey={dataKeys[0].key} nameKey={xKey} cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
              {data.map((_, i) => <Cell key={i} fill={dataKeys[i]?.color ?? COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip contentStyle={defaultTooltipStyle} formatter={tooltipFormatter as never} />
            <Legend iconType="circle" iconSize={8} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    )
  }

  if (type === 'area') {
    return (
      <div className={className}>
        {title && <p className="text-sm font-semibold text-slate-700 mb-3">{title}</p>}
        <ResponsiveContainer width="100%" height={height}>
          <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 10 }}>
            <defs>
              {dataKeys.map((dk, i) => (
                <linearGradient key={dk.key} id={`grad-${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={dk.color ?? COLORS[i]} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={dk.color ?? COLORS[i]} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey={xKey} tick={tickStyle} axisLine={false} tickLine={false} />
            <YAxis tick={tickStyle} axisLine={false} tickLine={false} tickFormatter={formatY} width={55} />
            <Tooltip contentStyle={defaultTooltipStyle} formatter={tooltipFormatter as never} />
            {referenceLine && <ReferenceLine y={referenceLine.y} stroke="#94A3B8" strokeDasharray="4 4" label={{ value: referenceLine.label, fill: '#94A3B8', fontSize: 11 }} />}
            {dataKeys.map((dk, i) => (
              <Area key={dk.key} type="monotone" dataKey={dk.key} name={dk.label} stroke={dk.color ?? COLORS[i]} fill={`url(#grad-${i})`} strokeWidth={2} dot={false} />
            ))}
            <Legend iconType="circle" iconSize={8} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    )
  }

  if (type === 'bar' || type === 'bar-multi') {
    return (
      <div className={className}>
        {title && <p className="text-sm font-semibold text-slate-700 mb-3">{title}</p>}
        <ResponsiveContainer width="100%" height={height}>
          <BarChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 10 }} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis dataKey={xKey} tick={tickStyle} axisLine={false} tickLine={false} />
            <YAxis tick={tickStyle} axisLine={false} tickLine={false} tickFormatter={formatY} width={55} />
            <Tooltip contentStyle={defaultTooltipStyle} formatter={tooltipFormatter as never} cursor={{ fill: 'rgba(91,95,239,0.04)' }} />
            <Legend iconType="circle" iconSize={8} />
            {dataKeys.map((dk, i) => (
              <Bar key={dk.key} dataKey={dk.key} name={dk.label} fill={dk.color ?? COLORS[i]} radius={[3, 3, 0, 0]} maxBarSize={32} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    )
  }

  // line (default)
  return (
    <div className={className}>
      {title && <p className="text-sm font-semibold text-slate-700 mb-3">{title}</p>}
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
          <XAxis dataKey={xKey} tick={tickStyle} axisLine={false} tickLine={false} />
          <YAxis tick={tickStyle} axisLine={false} tickLine={false} tickFormatter={formatY} width={55} />
          <Tooltip contentStyle={defaultTooltipStyle} formatter={tooltipFormatter as never} />
          {referenceLine && <ReferenceLine y={referenceLine.y} stroke="#94A3B8" strokeDasharray="4 4" label={{ value: referenceLine.label, fill: '#94A3B8', fontSize: 11 }} />}
          {dataKeys.map((dk, i) => (
            <Line key={dk.key} type="monotone" dataKey={dk.key} name={dk.label} stroke={dk.color ?? COLORS[i]} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
          ))}
          <Legend iconType="circle" iconSize={8} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
