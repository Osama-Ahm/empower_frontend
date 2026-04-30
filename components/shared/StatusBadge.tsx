import { cn } from '@/lib/utils'

type BadgeVariant = 'active' | 'trial' | 'past_due' | 'canceled' | 'paused' |
  'open' | 'in-progress' | 'closed' |
  'connected' | 'error' | 'disconnected' |
  'published' | 'draft' | 'scheduled' | 'archived' |
  'starter' | 'growth' | 'scale' | 'enterprise' |
  'high' | 'medium' | 'low' |
  'inbound' | 'outbound' |
  'completed' | 'failed' | 'busy' | 'no-answer' |
  'positive' | 'neutral' | 'negative' |
  'retell' | 'vapi' |
  'super admin' | 'ops' | 'support' | 'read-only'

const VARIANT_STYLES: Record<string, string> = {
  active:       'bg-emerald-50 text-emerald-700 border-emerald-200',
  trial:        'bg-amber-50 text-amber-700 border-amber-200',
  past_due:     'bg-red-50 text-red-700 border-red-200',
  canceled:     'bg-slate-100 text-slate-500 border-slate-200',
  paused:       'bg-slate-100 text-slate-600 border-slate-200',
  open:         'bg-blue-50 text-blue-700 border-blue-200',
  'in-progress':'bg-violet-50 text-violet-700 border-violet-200',
  closed:       'bg-slate-100 text-slate-500 border-slate-200',
  connected:    'bg-emerald-50 text-emerald-700 border-emerald-200',
  error:        'bg-red-50 text-red-700 border-red-200',
  disconnected: 'bg-slate-100 text-slate-500 border-slate-200',
  published:    'bg-emerald-50 text-emerald-700 border-emerald-200',
  draft:        'bg-slate-100 text-slate-500 border-slate-200',
  scheduled:    'bg-blue-50 text-blue-700 border-blue-200',
  archived:     'bg-slate-100 text-slate-400 border-slate-200',
  starter:      'bg-slate-100 text-slate-600 border-slate-200',
  growth:       'bg-blue-50 text-blue-700 border-blue-200',
  scale:        'bg-violet-50 text-violet-700 border-violet-200',
  enterprise:   'bg-amber-50 text-amber-700 border-amber-200',
  high:         'bg-red-50 text-red-700 border-red-200',
  medium:       'bg-amber-50 text-amber-700 border-amber-200',
  low:          'bg-slate-100 text-slate-500 border-slate-200',
  inbound:      'bg-blue-50 text-blue-700 border-blue-200',
  outbound:     'bg-violet-50 text-violet-700 border-violet-200',
  completed:    'bg-emerald-50 text-emerald-700 border-emerald-200',
  failed:       'bg-red-50 text-red-700 border-red-200',
  busy:         'bg-amber-50 text-amber-700 border-amber-200',
  'no-answer':  'bg-slate-100 text-slate-500 border-slate-200',
  positive:     'bg-emerald-50 text-emerald-700 border-emerald-200',
  neutral:      'bg-slate-100 text-slate-600 border-slate-200',
  negative:     'bg-red-50 text-red-700 border-red-200',
  retell:       'bg-indigo-50 text-indigo-700 border-indigo-200',
  vapi:         'bg-cyan-50 text-cyan-700 border-cyan-200',
  'super admin':'bg-violet-50 text-violet-700 border-violet-200',
  ops:          'bg-blue-50 text-blue-700 border-blue-200',
  support:      'bg-emerald-50 text-emerald-700 border-emerald-200',
  'read-only':  'bg-slate-100 text-slate-500 border-slate-200',
}

interface StatusBadgeProps {
  status: string
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const key = status.toLowerCase()
  const styles = VARIANT_STYLES[key] ?? 'bg-slate-100 text-slate-600 border-slate-200'
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize', styles, className)}>
      {status.replace(/_/g, ' ')}
    </span>
  )
}
