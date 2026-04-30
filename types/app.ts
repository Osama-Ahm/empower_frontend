import type { PlanName, CustomerStatus } from './admin'

export interface AppUser {
  id: string
  name: string
  email: string
  companyName: string
  plan: PlanName
  status: CustomerStatus
  mrr: number
  minutesThisMonth: number
  minutesIncluded: number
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
  renewalDate: string
  nextInvoiceAmount: number
  signupDate: string
  industry: string
  country: string
  paymentMethod: string
}

export interface KnowledgeBase {
  id: string
  name: string
  description: string
  documentCount: number
  status: 'active' | 'processing' | 'error'
  lastUpdated: string
  createdAt: string
  agentIds: string[]
  agentNames: string[]
  sizeKb: number
}

export interface PhoneNumber {
  id: string
  number: string
  label: string
  status: 'active' | 'inactive'
  agentId?: string
  agentName?: string
  direction: 'inbound' | 'outbound' | 'both'
  callsToday: number
  callsTotal: number
  provider: string
  acquiredAt: string
}

export interface Campaign {
  id: string
  name: string
  status: 'active' | 'paused' | 'completed' | 'draft' | 'scheduled'
  agentId: string
  agentName: string
  targetCount: number
  contactedCount: number
  connectedCount: number
  convertedCount: number
  scheduledAt: string
  completedAt?: string
  createdAt: string
  description?: string
}

export interface HITLItem {
  id: string
  callId: string
  agentName: string
  callerNumber: string
  duration: number
  flagReason: string
  flaggedAt: string
  status: 'pending' | 'approved' | 'rejected'
  sentiment: 'positive' | 'neutral' | 'negative'
  leadScore: number
  transcriptSnippet: string
}

export interface AppInvoice {
  id: string
  date: string
  amount: number
  status: 'paid' | 'pending' | 'failed'
  description: string
}

export interface UserIntegration {
  id: string
  type: string
  status: 'connected' | 'error' | 'disconnected'
  lastSync: string
  errorMessage?: string
  category: 'crm' | 'calendar' | 'communication' | 'telephony' | 'automation'
  description: string
}
