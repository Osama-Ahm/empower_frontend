export type PlanName = 'Starter' | 'Growth' | 'Scale' | 'Enterprise'
export type CustomerStatus = 'active' | 'trial' | 'past_due' | 'canceled' | 'paused'
export type AgentStatus = 'active' | 'paused' | 'archived'
export type Provider = 'Retell' | 'Vapi'
export type CallDirection = 'inbound' | 'outbound'
export type CallStatus = 'completed' | 'failed' | 'busy' | 'no-answer' | 'in-progress'
export type Sentiment = 'positive' | 'neutral' | 'negative'
export type IntegrationStatus = 'connected' | 'error' | 'disconnected'
export type AdminRole = 'Super Admin' | 'Ops' | 'Support' | 'Read-Only'
export type TicketStatus = 'open' | 'in-progress' | 'closed'
export type TicketPriority = 'high' | 'medium' | 'low'
export type AnnouncementStatus = 'draft' | 'scheduled' | 'published' | 'archived'
export type CouponType = 'percentage' | 'dollar' | 'free-trial'
export type ActivityType = 'signup' | 'upgrade' | 'error' | 'payment-failed' | 'payment-success' | 'addon'

export interface Customer {
  id: string
  name: string
  email: string
  plan: PlanName
  status: CustomerStatus
  mrr: number
  minutesThisMonth: number
  minutesIncluded: number
  lastActivity: string
  signupDate: string
  lifetimeRevenue: number
  lifetimeVendorCost: number
  totalCalls: number
  agentCount: number
  phone?: string
  notes?: string
  industry?: string
  country?: string
  renewalDate?: string
  paymentMethod?: string
  integrations?: Integration[]
  [key: string]: any
}

export interface Agent {
  id: string
  customerId: string
  customerName: string
  name: string
  status: AgentStatus
  provider: Provider
  phoneNumber: string
  callsToday: number
  callsTotal: number
  lastActive: string
  createdAt: string
  language?: string
  [key: string]: any
}

export interface Call {
  id: string
  customerId: string
  customerName: string
  agentId: string
  agentName: string
  direction: CallDirection
  fromNumber: string
  toNumber: string
  duration: number
  status: CallStatus
  sentiment: Sentiment
  leadScore: number
  timestamp: string
  costProvider: number
  costBilled: number
  [key: string]: any
}

export interface UsageRecord {
  customerId: string
  customerName: string
  month: string
  voiceMinutes: number
  voiceCost: number
  voicePrice: number
  plan: PlanName
}

export interface MonthlyMetric {
  month: string
  revenue: number
  vendorCost: number
  margin: number
  marginPct: number
  customerCount: number
  churnRate: number
  newSignups: number
}

export interface Integration {
  id: string
  customerId: string
  customerName: string
  type: string
  status: IntegrationStatus
  lastSync: string
  errorMessage?: string
}

export interface IntegrationHealth {
  type: string
  totalConnections: number
  successRate: number
  errorsLast24h: number
  lastChecked: string
  status: IntegrationStatus
}

export interface AuditLog {
  id: string
  timestamp: string
  actor: string
  action: string
  resourceType: string
  resourceId: string
  details: string
  ipAddress: string
}

export interface SupportTicket {
  id: string
  customerId: string
  customerName: string
  subject: string
  status: TicketStatus
  priority: TicketPriority
  createdAt: string
  updatedAt: string
  assignedTo?: string
  messages?: Array<{ sender: string; content: string; timestamp: string; isAdmin: boolean }>
}

export interface Announcement {
  id: string
  title: string
  body: string
  target: 'all' | 'plan' | 'org'
  targetValue?: string
  channels: Array<'in-app' | 'email'>
  status: AnnouncementStatus
  createdBy: string
  publishDate: string
}

export interface FeatureFlag {
  id: string
  name: string
  codeName: string
  description: string
  status: boolean
  target: 'global' | 'plan' | 'org'
  targetValue?: string
  createdAt: string
  updatedAt: string
}

export interface AdminUser {
  id: string
  email: string
  name: string
  role: AdminRole
  status: 'active' | 'suspended'
  twoFAEnabled: boolean
  lastLogin: string
}

export interface Coupon {
  id: string
  code: string
  discountType: CouponType
  discountAmount: number
  usageLimit: number
  usageCount: number
  validFrom: string
  validUntil: string
  status: 'active' | 'expired'
  description?: string
  target?: string
  [key: string]: any
}

export interface Plan {
  id: string
  name: PlanName
  description: string
  monthlyPrice: number
  annualPrice: number
  includedMinutes: number
  overageRate: number
  maxConcurrentCalls: number
  maxAgents: number
  maxKnowledgeBases: number
  maxPhoneNumbers: number
  features: {
    crmIntegration: boolean
    multilingual: boolean
    hitlReview: boolean
    calendarBooking: boolean
    outboundCampaigns: boolean
    whiteLabel: boolean
  }
  isPublic: boolean
  isActive: boolean
  subscriberCount?: number
}

export interface Vendor {
  id: string
  name: string
  logo?: string
  status: 'connected' | 'disconnected'
  currentMonthSpend: number
  ytdSpend: number
  budgetAlert: number
  lastSynced: string
  category: 'voice' | 'telephony' | 'payment' | 'tts'
}

export interface VendorUsage {
  provider: string
  minutes: number
  costPerMinute: number
  totalCost: number
  pct: number
}

export interface ActivityEvent {
  id: string
  type: ActivityType
  description: string
  timestamp: string
  customerId?: string
  customerName?: string
  link?: string
}
