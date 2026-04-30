'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, MessageSquare, ChevronDown, ChevronUp, Send } from 'lucide-react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { myTickets } from '@/lib/mock-user-data'
import { MOCK_USER } from '@/lib/user-auth'
import { formatRelativeTime, formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'

type TicketStatus = 'open' | 'in-progress' | 'closed'
type TicketPriority = 'high' | 'medium' | 'low'

interface UserTicket {
  id: string
  subject: string
  status: TicketStatus
  priority: TicketPriority
  createdAt: string
  updatedAt: string
  messages?: Array<{ sender: string; content: string; timestamp: string; isAdmin: boolean }>
}

export function MySupport() {
  const [tickets, setTickets] = useState<UserTicket[]>(myTickets as UserTicket[])
  const [expanded, setExpanded] = useState<string | null>(null)
  const [showNew, setShowNew] = useState(false)
  const [newSubject, setNewSubject] = useState('')
  const [newBody, setNewBody] = useState('')
  const [replyText, setReplyText] = useState<Record<string, string>>({})
  const [filter, setFilter] = useState<'all' | TicketStatus>('all')

  const filtered = tickets.filter(t => filter === 'all' || t.status === filter)

  const handleNewTicket = () => {
    if (!newSubject.trim() || !newBody.trim()) return
    const newTicket = {
      id: `ticket-${Date.now()}`,
      subject: newSubject,
      status: 'open' as const,
      priority: 'medium' as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: [
        {
          sender: MOCK_USER.name,
          content: newBody,
          timestamp: new Date().toISOString(),
          isAdmin: false,
        },
      ],
    }
    setTickets(prev => [newTicket, ...prev])
    setNewSubject('')
    setNewBody('')
    setShowNew(false)
    setExpanded(newTicket.id)
  }

  const handleReply = (ticketId: string) => {
    const text = replyText[ticketId]?.trim()
    if (!text) return
    setTickets(prev => prev.map(t =>
      t.id === ticketId
        ? {
            ...t,
            updatedAt: new Date().toISOString(),
            messages: [...(t.messages ?? []), {
              sender: MOCK_USER.name,
              content: text,
              timestamp: new Date().toISOString(),
              isAdmin: false,
            }],
          }
        : t
    ))
    setReplyText(prev => ({ ...prev, [ticketId]: '' }))
  }

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Support</h1>
          <p className="text-sm text-slate-500 mt-1">Raise issues or questions with the Empower AI 365 team</p>
        </div>
        <button
          onClick={() => setShowNew(s => !s)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5B5FEF] text-white text-sm font-semibold hover:bg-indigo-600 transition-colors"
        >
          <Plus size={15} />
          New Ticket
        </button>
      </div>

      {/* New Ticket Form */}
      <AnimatePresence>
        {showNew && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <p className="text-sm font-semibold text-slate-800">New Support Ticket</p>
              <input
                value={newSubject}
                onChange={e => setNewSubject(e.target.value)}
                placeholder="Subject — what's the issue?"
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
              <textarea
                value={newBody}
                onChange={e => setNewBody(e.target.value)}
                placeholder="Describe the issue in detail…"
                rows={4}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 resize-none"
              />
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowNew(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleNewTicket}
                  disabled={!newSubject.trim() || !newBody.trim()}
                  className="px-4 py-2 rounded-lg bg-[#5B5FEF] text-white text-sm font-semibold hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Submit Ticket
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Status:</span>
        <div className="flex gap-1">
          {(['all', 'open', 'in-progress', 'closed'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-semibold transition-colors capitalize',
                filter === f ? 'bg-[#5B5FEF] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              )}
            >
              {f.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Ticket List */}
      <div className="space-y-3">
        {filtered.map((ticket, i) => (
          <motion.div
            key={ticket.id}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
          >
            {/* Ticket Header */}
            <button
              onClick={() => setExpanded(expanded === ticket.id ? null : ticket.id)}
              className="w-full flex items-start gap-3 px-5 py-4 text-left hover:bg-slate-50 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <MessageSquare size={14} className="text-[#5B5FEF]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-semibold text-slate-800">{ticket.subject}</p>
                  <StatusBadge status={ticket.status} />
                  <StatusBadge status={ticket.priority} />
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Opened {formatDate(ticket.createdAt)} · Last updated {formatRelativeTime(ticket.updatedAt)}
                  · {ticket.messages?.length ?? 0} message{(ticket.messages?.length ?? 0) !== 1 ? 's' : ''}
                </p>
              </div>
              {expanded === ticket.id
                ? <ChevronUp size={16} className="text-slate-400 flex-shrink-0 mt-1" />
                : <ChevronDown size={16} className="text-slate-400 flex-shrink-0 mt-1" />
              }
            </button>

            {/* Thread */}
            <AnimatePresence>
              {expanded === ticket.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-slate-100 px-5 py-4 space-y-4">
                    {/* Messages */}
                    <div className="space-y-3">
                      {ticket.messages?.map((msg, mi) => (
                        <div
                          key={mi}
                          className={cn(
                            'flex',
                            msg.isAdmin ? 'justify-start' : 'justify-end'
                          )}
                        >
                          <div className={cn(
                            'max-w-[80%] px-3.5 py-2.5 rounded-xl text-sm',
                            msg.isAdmin
                              ? 'bg-slate-100 text-slate-700'
                              : 'bg-[#5B5FEF] text-white'
                          )}>
                            <p className={cn('text-[10px] font-semibold mb-1', msg.isAdmin ? 'text-slate-500' : 'text-indigo-200')}>
                              {msg.sender}
                            </p>
                            <p className="leading-relaxed">{msg.content}</p>
                            <p className={cn('text-[10px] mt-1', msg.isAdmin ? 'text-slate-400' : 'text-indigo-300')}>
                              {formatRelativeTime(msg.timestamp)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Reply */}
                    {ticket.status !== 'closed' && (
                      <div className="flex gap-2 pt-2 border-t border-slate-100">
                        <input
                          value={replyText[ticket.id] ?? ''}
                          onChange={e => setReplyText(prev => ({ ...prev, [ticket.id]: e.target.value }))}
                          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleReply(ticket.id)}
                          placeholder="Type a reply…"
                          className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                        />
                        <button
                          onClick={() => handleReply(ticket.id)}
                          disabled={!replyText[ticket.id]?.trim()}
                          className="px-3 py-2 rounded-lg bg-[#5B5FEF] text-white hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        >
                          <Send size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}

        {filtered.length === 0 && (
          <div className="py-16 text-center text-sm text-slate-400">
            No tickets match this filter.
          </div>
        )}
      </div>
    </div>
  )
}
