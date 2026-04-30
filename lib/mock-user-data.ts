import type { Agent, Call } from '@/types/admin'
import type {
  KnowledgeBase, PhoneNumber, Campaign, HITLItem, AppInvoice, UserIntegration,
} from '@/types/app'
import { mockAgents, mockCalls, mockAnnouncements } from '@/lib/mock-data'

// ─── Helpers ────────────────────────────────────────────────────────────────
const hoursAgo = (n: number) => new Date(Date.now() - n * 3_600_000).toISOString()
const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString()
const minsAgo = (n: number) => new Date(Date.now() - n * 60_000).toISOString()

// ─── My Agents (Acme Corp — cust-001) ───────────────────────────────────────
export const myAgents: Agent[] = mockAgents.filter(a => a.customerId === 'cust-001')

// ─── My Calls ───────────────────────────────────────────────────────────────
export const myCalls: Call[] = mockCalls.filter(c => c.customerId === 'cust-001')

// ─── My Monthly Usage ────────────────────────────────────────────────────────
const now = new Date()
export const myMonthlyUsage = Array.from({ length: 12 }, (_, i) => {
  const date = new Date(now.getFullYear(), now.getMonth() - (11 - i), 1)
  const monthStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
  const isCurrentMonth = i === 11
  const voiceMinutes = isCurrentMonth ? 1547 : 800 + Math.floor(Math.random() * 900)
  return {
    month: monthStr,
    voiceMinutes,
    included: 2000,
    overageMinutes: Math.max(0, voiceMinutes - 2000),
    cost: 299 + Math.max(0, voiceMinutes - 2000) * 0.14,
  }
})

// ─── My Integrations ─────────────────────────────────────────────────────────
export const myIntegrations: UserIntegration[] = [
  {
    id: 'int-001', type: 'HubSpot', status: 'connected', lastSync: minsAgo(8),
    category: 'crm', description: 'Sync contacts, deals, and call outcomes to HubSpot CRM.',
  },
  {
    id: 'int-002', type: 'Google Calendar', status: 'connected', lastSync: minsAgo(2),
    category: 'calendar', description: 'Book appointments directly into Google Calendar during calls.',
  },
  {
    id: 'int-003', type: 'GoHighLevel', status: 'error', lastSync: hoursAgo(3),
    errorMessage: 'OAuth token expired — click Reconnect to restore access.',
    category: 'crm', description: 'Sync leads and pipeline stages to GoHighLevel.',
  },
  {
    id: 'int-004', type: 'Slack', status: 'connected', lastSync: minsAgo(15),
    category: 'communication', description: 'Get real-time call notifications and alerts in Slack.',
  },
  {
    id: 'int-005', type: 'Webhook', status: 'error', lastSync: hoursAgo(6),
    errorMessage: 'Endpoint returning 502 — check your server is reachable.',
    category: 'automation', description: 'Send call data to any custom endpoint via HTTP webhook.',
  },
]

export const availableIntegrations: Pick<UserIntegration, 'type' | 'category' | 'description'>[] = [
  { type: 'Salesforce', category: 'crm', description: 'Enterprise CRM sync for contacts and opportunities.' },
  { type: 'Calendly', category: 'calendar', description: 'Book meetings via Calendly links during live calls.' },
  { type: 'Twilio', category: 'telephony', description: 'Bring your own Twilio number for custom routing.' },
  { type: 'Zapier', category: 'automation', description: 'Connect 5,000+ apps using Zapier triggers.' },
]

// ─── Knowledge Bases ─────────────────────────────────────────────────────────
export const myKnowledgeBases: KnowledgeBase[] = [
  {
    id: 'kb-001',
    name: 'General FAQ',
    description: 'Answers to common customer questions about pricing, services, and policies.',
    documentCount: 12,
    status: 'active',
    lastUpdated: daysAgo(3),
    createdAt: daysAgo(120),
    agentIds: ['agent-001', 'agent-002'],
    agentNames: ['Sarah (Inbound)', 'Max (Sales)'],
    sizeKb: 248,
  },
  {
    id: 'kb-002',
    name: 'Sales Scripts',
    description: 'Objection handling, pricing responses, and closing talk tracks for outbound.',
    documentCount: 8,
    status: 'active',
    lastUpdated: daysAgo(7),
    createdAt: daysAgo(90),
    agentIds: ['agent-002'],
    agentNames: ['Max (Sales)'],
    sizeKb: 184,
  },
  {
    id: 'kb-003',
    name: 'Property Listings Q3 2025',
    description: 'Current listings, addresses, pricing, and key selling points for agents.',
    documentCount: 31,
    status: 'processing',
    lastUpdated: daysAgo(1),
    createdAt: daysAgo(1),
    agentIds: [],
    agentNames: [],
    sizeKb: 912,
  },
]

// ─── Phone Numbers ────────────────────────────────────────────────────────────
export const myPhoneNumbers: PhoneNumber[] = [
  {
    id: 'num-001',
    number: '+1 (555) 100-0001',
    label: 'Main Inbound Line',
    status: 'active',
    agentId: 'agent-001',
    agentName: 'Sarah (Inbound)',
    direction: 'inbound',
    callsToday: 14,
    callsTotal: 1203,
    provider: 'Twilio',
    acquiredAt: daysAgo(165),
  },
  {
    id: 'num-002',
    number: '+1 (555) 100-0002',
    label: 'Sales Outbound',
    status: 'active',
    agentId: 'agent-002',
    agentName: 'Max (Sales)',
    direction: 'both',
    callsToday: 27,
    callsTotal: 874,
    provider: 'Telnyx',
    acquiredAt: daysAgo(90),
  },
]

// ─── Outbound Campaigns ────────────────────────────────────────────────────────
export const myCampaigns: Campaign[] = [
  {
    id: 'camp-001',
    name: 'Q2 Lead Nurture',
    status: 'active',
    agentId: 'agent-002',
    agentName: 'Max (Sales)',
    targetCount: 250,
    contactedCount: 173,
    connectedCount: 94,
    convertedCount: 22,
    scheduledAt: daysAgo(5),
    createdAt: daysAgo(7),
    description: 'Follow up with warm leads from Q1 webinar registrations.',
  },
  {
    id: 'camp-002',
    name: 'May Re-engagement',
    status: 'scheduled',
    agentId: 'agent-002',
    agentName: 'Max (Sales)',
    targetCount: 120,
    contactedCount: 0,
    connectedCount: 0,
    convertedCount: 0,
    scheduledAt: daysAgo(-2),
    createdAt: daysAgo(1),
    description: 'Re-engage leads that went cold in April.',
  },
  {
    id: 'camp-003',
    name: 'March Property Tour Invites',
    status: 'completed',
    agentId: 'agent-002',
    agentName: 'Max (Sales)',
    targetCount: 80,
    contactedCount: 80,
    connectedCount: 51,
    convertedCount: 18,
    scheduledAt: daysAgo(45),
    completedAt: daysAgo(38),
    createdAt: daysAgo(50),
    description: 'Invite warm prospects to March open house events.',
  },
  {
    id: 'camp-004',
    name: 'Q1 Cold Outreach — Draft',
    status: 'draft',
    agentId: 'agent-002',
    agentName: 'Max (Sales)',
    targetCount: 500,
    contactedCount: 0,
    connectedCount: 0,
    convertedCount: 0,
    scheduledAt: '',
    createdAt: daysAgo(2),
    description: 'New cold list from purchased data — review before launching.',
  },
]

// ─── HITL Review Queue ────────────────────────────────────────────────────────
export const myHITLItems: HITLItem[] = [
  {
    id: 'hitl-001',
    callId: 'call-0042',
    agentName: 'Max (Sales)',
    callerNumber: '+1 (555) 234-5678',
    duration: 312,
    flagReason: 'AI confidence below threshold — pricing objection not handled',
    flaggedAt: minsAgo(45),
    status: 'pending',
    sentiment: 'negative',
    leadScore: 38,
    transcriptSnippet: '"…so your price is actually higher than your competitor, I was quoted $150 less per month from them—" [Agent paused for 4.2s] "…I understand your concern, let me look into that for you."',
  },
  {
    id: 'hitl-002',
    callId: 'call-0039',
    agentName: 'Sarah (Inbound)',
    callerNumber: '+1 (555) 876-5432',
    duration: 487,
    flagReason: 'Caller requested to speak to a human — agent attempted to continue',
    flaggedAt: hoursAgo(2),
    status: 'pending',
    sentiment: 'neutral',
    leadScore: 55,
    transcriptSnippet: '"Can I speak to an actual person please?" [Agent responded with product information instead of escalation path]',
  },
  {
    id: 'hitl-003',
    callId: 'call-0031',
    agentName: 'Emma (Support)',
    callerNumber: '+1 (555) 321-6543',
    duration: 198,
    flagReason: 'Possible compliance mention — caller referenced legal dispute',
    flaggedAt: hoursAgo(5),
    status: 'approved',
    sentiment: 'negative',
    leadScore: 20,
    transcriptSnippet: '"I\'ve already filed a complaint with the BBB about this and if this isn\'t resolved I\'ll be taking further action—"',
  },
]

// ─── Support Tickets ─────────────────────────────────────────────────────────
export const myTickets = [
  {
    id: 'ticket-001',
    subject: 'GoHighLevel integration not syncing leads',
    status: 'open' as const,
    priority: 'high' as const,
    createdAt: daysAgo(2),
    updatedAt: hoursAgo(4),
    messages: [
      { sender: 'Jordan Clarke', content: 'Hi, our GoHighLevel integration stopped syncing leads about 3 days ago. Leads are connecting via call but not appearing in GHL pipeline. Can you help?', timestamp: daysAgo(2), isAdmin: false },
      { sender: 'Support Team', content: 'Thanks for reaching out Jordan! We\'ve identified this as an OAuth token expiry on your end. Please go to Integrations → GoHighLevel → Reconnect and re-authorise. Let us know if that resolves it.', timestamp: hoursAgo(28), isAdmin: true },
      { sender: 'Jordan Clarke', content: 'I tried reconnecting but it gives me an error after I approve the OAuth screen — "redirect_uri_mismatch". What should I do?', timestamp: hoursAgo(4), isAdmin: false },
    ],
  },
  {
    id: 'ticket-002',
    subject: 'How do I add a second language to my agent?',
    status: 'closed' as const,
    priority: 'low' as const,
    createdAt: daysAgo(14),
    updatedAt: daysAgo(10),
    messages: [
      { sender: 'Jordan Clarke', content: 'We have Spanish-speaking callers coming in. Is there a way to configure the agent to respond in Spanish automatically?', timestamp: daysAgo(14), isAdmin: false },
      { sender: 'Support Team', content: 'Great news — your Growth plan includes multilingual support! Go to Agents → Edit Agent → Language Settings and enable "Auto-detect caller language". The agent will switch to Spanish automatically when it detects a Spanish-speaking caller.', timestamp: daysAgo(13), isAdmin: true },
      { sender: 'Jordan Clarke', content: 'Worked perfectly, thank you!', timestamp: daysAgo(10), isAdmin: false },
    ],
  },
]

// ─── Invoices ─────────────────────────────────────────────────────────────────
export const myInvoices: AppInvoice[] = [
  { id: 'inv-001', date: daysAgo(30), amount: 299, status: 'paid', description: 'Growth Plan — April 2026' },
  { id: 'inv-002', date: daysAgo(60), amount: 299, status: 'paid', description: 'Growth Plan — March 2026' },
  { id: 'inv-003', date: daysAgo(90), amount: 341, status: 'paid', description: 'Growth Plan — Feb 2026 + overage 300 min' },
  { id: 'inv-004', date: daysAgo(120), amount: 299, status: 'paid', description: 'Growth Plan — January 2026' },
]

// ─── Announcements (filtered for this user) ───────────────────────────────────
export const myAnnouncements = mockAnnouncements.filter(a => {
  if (a.status !== 'published') return false
  if (!a.channels.includes('in-app')) return false
  if (a.target === 'all') return true
  if (a.target === 'plan' && a.targetValue?.includes('Growth')) return true
  if (a.target === 'org' && a.targetValue?.includes('cust-001')) return true
  return false
})

// ─── Dashboard KPI snapshot ───────────────────────────────────────────────────
export const myKPISummary = {
  minutesThisMonth: 1547,
  minutesIncluded: 2000,
  minutesDelta: 12.4,
  callsToday: 41,
  callsThisMonth: 287,
  callsDelta: 8.1,
  activeAgents: myAgents.filter(a => a.status === 'active').length,
  totalAgents: myAgents.length,
  avgLeadScore: 68,
  connectionRate: 54.2,
  avgCallDuration: 4.3,
}
