import type {
  Customer, Agent, Call, UsageRecord, MonthlyMetric, Integration, IntegrationHealth,
  AuditLog, SupportTicket, Announcement, FeatureFlag, AdminUser, Coupon, Plan,
  Vendor, VendorUsage, ActivityEvent,
} from '@/types/admin'

// ─── Helpers ────────────────────────────────────────────────────────────────
let idCounter = 1
const uid = () => `id-${(idCounter++).toString().padStart(5, '0')}`

const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min
const randItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]
const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString()
const hoursAgo = (n: number) => new Date(Date.now() - n * 3_600_000).toISOString()
const minsAgo = (n: number) => new Date(Date.now() - n * 60_000).toISOString()

// ─── Plans ──────────────────────────────────────────────────────────────────
export const mockPlans: Plan[] = [
  {
    id: 'plan-starter', name: 'Starter', description: 'Perfect for small businesses.',
    monthlyPrice: 9900, annualPrice: 7900, includedMinutes: 500, overageRate: 17,
    maxConcurrentCalls: 5, maxAgents: 1, maxKnowledgeBases: 1, maxPhoneNumbers: 1,
    features: { crmIntegration: false, multilingual: false, hitlReview: false, calendarBooking: true, outboundCampaigns: false, whiteLabel: false },
    isPublic: true, isActive: true, subscriberCount: 28,
  },
  {
    id: 'plan-growth', name: 'Growth', description: 'For growing teams that need more power.',
    monthlyPrice: 29900, annualPrice: 23900, includedMinutes: 2000, overageRate: 14,
    maxConcurrentCalls: 20, maxAgents: 5, maxKnowledgeBases: 10, maxPhoneNumbers: 5,
    features: { crmIntegration: true, multilingual: true, hitlReview: true, calendarBooking: true, outboundCampaigns: true, whiteLabel: false },
    isPublic: true, isActive: true, subscriberCount: 41,
  },
  {
    id: 'plan-scale', name: 'Scale', description: 'High-volume enterprise calling.',
    monthlyPrice: 79900, annualPrice: 63900, includedMinutes: 6000, overageRate: 11,
    maxConcurrentCalls: 50, maxAgents: -1, maxKnowledgeBases: -1, maxPhoneNumbers: 20,
    features: { crmIntegration: true, multilingual: true, hitlReview: true, calendarBooking: true, outboundCampaigns: true, whiteLabel: true },
    isPublic: true, isActive: true, subscriberCount: 13,
  },
  {
    id: 'plan-enterprise', name: 'Enterprise', description: 'Custom for large organisations.',
    monthlyPrice: 0, annualPrice: 0, includedMinutes: -1, overageRate: 0,
    maxConcurrentCalls: -1, maxAgents: -1, maxKnowledgeBases: -1, maxPhoneNumbers: -1,
    features: { crmIntegration: true, multilingual: true, hitlReview: true, calendarBooking: true, outboundCampaigns: true, whiteLabel: true },
    isPublic: false, isActive: true, subscriberCount: 5,
  },
]

// ─── Customers ───────────────────────────────────────────────────────────────
const COMPANY_NAMES = [
  'Acme Corp','TechStartup Inc','GlobalServices LLC','RealEstate Pro','HealthCare Innovations',
  'Agencies United','FoodChain Inc','Velocity Digital','Apex Real Estate','Growth Agency Co.',
  'NovaTech Solutions','Bright Horizons','Urban Realty Group','Pacific HealthCare','Summit Finance',
  'Meridian Agencies','Blue Ocean Retail','Redwood Legal','Coastal Dental','Pinnacle Insurance',
  'Streamline Logistics','Sunrise Hospitality','Metro Automotive','ClearPath Consulting','Digital Vantage',
  'Northstar Marketing','Frontier Technologies','Horizon Wealth','Capital Connect','ProServe Group',
  'Alpha Analytics','BetaBridge LLC','ClearView Healthcare','Dynamo Realty','Elite Call Center',
  'Fusion Media Group','GridPoint Energy','Harbor Digital','Ignite Ventures','Jade Property',
  'Kinetic Sales Co.','LightSpeed CRM','MaxRevenue Inc.','NextGen Staffing','Omega Outreach',
  'PrimeLead Solutions','QuickBook Dental','Rapid Response Inc.','Solaris Agency','TrueNorth Advisors',
]

const DOMAINS = ['acmecorp.com','techstartup.io','globalservices.net','realestate.pro','healthcare.com',
  'agencies.io','foodchain.co','velocitydigital.com','apexre.com','growthco.io',
  'novatech.io','brighthorizons.co','urbanrealty.com','pacifichc.com','summitfin.com',
  'meridianagencies.com','blueocean.retail','redwoodlegal.com','coastaldental.io','pinnacleins.com',
  'streamline.io','sunrisehospitality.co','metroauto.com','clearpath.io','digitalvantage.co',
  'northstarmarketing.com','frontiertech.io','horizonwealth.co','capitalconnect.io','proserve.group',
  'alphaanalytics.io','betabridge.co','clearviewhc.com','dynamorealty.io','elitecall.co',
  'fusionmedia.io','gridpoint.energy','harbordigital.co','igniteventures.io','jadeprop.co',
  'kineticsales.io','lightspeedcrm.co','maxrevenue.io','nextgenstaffing.co','omegaoutreach.io',
  'primelead.io','quickbookdental.co','rapidresponse.io','solarisagency.co','truenorthadv.co',
]

const INDUSTRIES = ['Real Estate','Healthcare','Agencies','E-Commerce','Finance','Restaurants','Legal','Insurance','Logistics','Technology']
const COUNTRIES = ['US','US','US','US','US','CA','GB','AU','AE','US']

export const mockCustomers: Customer[] = COMPANY_NAMES.map((name, i) => {
  const plan = i < 28 ? 'Starter' : i < 28 + 41 ? 'Growth' : i < 28 + 41 + 13 ? 'Scale' : 'Enterprise'
  const planObj = mockPlans.find(p => p.name === plan)!
  const status = i < 40 ? 'active' : i < 45 ? 'trial' : i < 47 ? 'past_due' : i < 49 ? 'paused' : 'canceled'
  const mrr = plan === 'Starter' ? 99 : plan === 'Growth' ? randInt(299, 599) : plan === 'Scale' ? randInt(799, 1600) : randInt(2000, 5000)
  const minutesThisMonth = randInt(100, planObj.includedMinutes > 0 ? planObj.includedMinutes * 1.3 : 8000)
  const signupDaysAgo = randInt(10, 400)
  const totalCalls = Math.round(minutesThisMonth / 4) + randInt(0, 200)
  const lifetimeRevenue = mrr * randInt(1, 14)
  const lifetimeVendorCost = Math.round(lifetimeRevenue * (0.32 + Math.random() * 0.12))

  return {
    id: `cust-${String(i + 1).padStart(3, '0')}`,
    name,
    email: `admin@${DOMAINS[i]}`,
    plan: plan as Customer['plan'],
    status: status as Customer['status'],
    mrr,
    minutesThisMonth,
    minutesIncluded: planObj.includedMinutes > 0 ? planObj.includedMinutes : 99999,
    lastActivity: i < 5 ? minsAgo(randInt(5, 90)) : i < 20 ? hoursAgo(randInt(1, 23)) : daysAgo(randInt(1, 14)),
    signupDate: daysAgo(signupDaysAgo).split('T')[0],
    lifetimeRevenue,
    lifetimeVendorCost,
    totalCalls,
    agentCount: plan === 'Starter' ? 1 : plan === 'Growth' ? randInt(2, 5) : randInt(3, 12),
    industry: INDUSTRIES[i % INDUSTRIES.length],
    country: COUNTRIES[i % COUNTRIES.length],
    renewalDate: daysAgo(-randInt(5, 35)).split('T')[0],
    paymentMethod: randItem(['Visa •••• 4242', 'Mastercard •••• 5555', 'Amex •••• 3782']),
    notes: i === 0 ? 'VIP customer — founder relationship. Handle with care.' : undefined,
  }
})

// ─── Agents ──────────────────────────────────────────────────────────────────
const AGENT_NAMES = [
  'Sarah (Inbound)','Max (Sales)','Emma (Support)','Alex (Qualifier)','Jordan (Outbound)',
  'Riley (Booking)','Taylor (Follow-up)','Morgan (Re-engage)','Casey (Intake)','Drew (Closer)',
  'Sam (Scheduler)','Blake (Survey)','Jamie (Lead Gen)','Avery (Reminder)','Quinn (Retention)',
  'Reese (Cold Outreach)','Finley (Onboarding)','Rowan (After Hours)','Dakota (Escalation)','Sage (Multilingual)',
  'Parker (Healthcare)','Harley (Real Estate)','Lennon (Finance)','Scout (Restaurant)','Reed (Legal)',
  'Atlas (Insurance)','River (E-Commerce)','Phoenix (Agency)','Remy (Tech)','Sloane (Logistics)',
]

export const mockAgents: Agent[] = AGENT_NAMES.map((name, i) => {
  const customerIdx = Math.floor(i / 3)
  const customer = mockCustomers[Math.min(customerIdx, mockCustomers.length - 1)]
  return {
    id: `agent-${String(i + 1).padStart(3, '0')}`,
    customerId: customer.id,
    customerName: customer.name,
    name,
    status: i < 25 ? 'active' : i < 28 ? 'paused' : 'archived',
    provider: i % 3 === 0 ? 'Vapi' : 'Retell',
    phoneNumber: `+1-555-${String(1000 + i).padStart(4, '0')}`,
    callsToday: randInt(0, 45),
    callsTotal: randInt(50, 2000),
    lastActive: i < 15 ? hoursAgo(randInt(0, 8)) : daysAgo(randInt(1, 7)),
    createdAt: daysAgo(randInt(10, 200)).split('T')[0],
    language: i % 5 === 0 ? 'Arabic' : i % 5 === 1 ? 'Spanish' : 'English',
  }
})

// ─── Calls ───────────────────────────────────────────────────────────────────
const STATUSES: Call['status'][] = ['completed','completed','completed','completed','failed','busy','no-answer']
const SENTIMENTS: Call['sentiment'][] = ['positive','positive','neutral','neutral','negative']

export const mockCalls: Call[] = Array.from({ length: 120 }, (_, i) => {
  const customer = randItem(mockCustomers.slice(0, 20))
  const agent = mockAgents.find(a => a.customerId === customer.id) ?? mockAgents[0]
  const duration = randInt(30, 480)
  const costProvider = Math.round(duration / 60 * 15)
  return {
    id: `call-${String(i + 1).padStart(4, '0')}`,
    customerId: customer.id,
    customerName: customer.name,
    agentId: agent.id,
    agentName: agent.name,
    direction: i % 3 === 0 ? 'outbound' : 'inbound',
    fromNumber: `+1-555-${String(2000 + i).padStart(4, '0')}`,
    toNumber: agent.phoneNumber,
    duration,
    status: randItem(STATUSES),
    sentiment: randItem(SENTIMENTS),
    leadScore: randInt(20, 99),
    timestamp: i < 20 ? hoursAgo(randInt(0, 12)) : daysAgo(randInt(0, 30)),
    costProvider,
    costBilled: Math.round(costProvider * 1.6),
  }
})

// ─── Usage Records (12 months per top 10 customers) ─────────────────────────
export const mockUsageRecords: UsageRecord[] = []
const now = new Date()
for (let m = 11; m >= 0; m--) {
  const date = new Date(now.getFullYear(), now.getMonth() - m, 1)
  const monthStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
  mockCustomers.slice(0, 20).forEach(c => {
    const mins = randInt(200, 4000)
    mockUsageRecords.push({
      customerId: c.id, customerName: c.name, month: monthStr,
      voiceMinutes: mins, voiceCost: mins * 14, voicePrice: mins * 22, plan: c.plan,
    })
  })
}

// ─── Monthly Platform Metrics ────────────────────────────────────────────────
export const mockMonthlyMetrics: MonthlyMetric[] = Array.from({ length: 12 }, (_, i) => {
  const date = new Date(now.getFullYear(), now.getMonth() - (11 - i), 1)
  const monthStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
  const revenue = 30000 + i * 1700 + randInt(-500, 500)
  const vendorCost = Math.round(revenue * (0.36 + Math.random() * 0.04))
  const margin = revenue - vendorCost
  return {
    month: monthStr,
    revenue,
    vendorCost,
    margin,
    marginPct: Math.round((margin / revenue) * 1000) / 10,
    customerCount: 60 + i * 2 + randInt(0, 3),
    churnRate: +(2.8 - i * 0.06 + Math.random() * 0.4).toFixed(1),
    newSignups: randInt(3, 8),
  }
})

// ─── Integrations Health ──────────────────────────────────────────────────────
export const mockIntegrationHealth: IntegrationHealth[] = [
  { type: 'HubSpot', totalConnections: 32, successRate: 98.2, errorsLast24h: 1, lastChecked: minsAgo(2), status: 'connected' },
  { type: 'Salesforce', totalConnections: 14, successRate: 99.7, errorsLast24h: 0, lastChecked: minsAgo(3), status: 'connected' },
  { type: 'GoHighLevel', totalConnections: 28, successRate: 96.4, errorsLast24h: 4, lastChecked: minsAgo(2), status: 'error' },
  { type: 'Google Calendar', totalConnections: 45, successRate: 99.9, errorsLast24h: 0, lastChecked: minsAgo(1), status: 'connected' },
  { type: 'Calendly', totalConnections: 38, successRate: 99.1, errorsLast24h: 1, lastChecked: minsAgo(4), status: 'connected' },
  { type: 'Slack', totalConnections: 22, successRate: 100, errorsLast24h: 0, lastChecked: minsAgo(2), status: 'connected' },
  { type: 'Twilio', totalConnections: 61, successRate: 94.8, errorsLast24h: 8, lastChecked: minsAgo(1), status: 'error' },
  { type: 'Telnyx', totalConnections: 19, successRate: 97.3, errorsLast24h: 2, lastChecked: minsAgo(3), status: 'connected' },
  { type: 'Webhook', totalConnections: 54, successRate: 91.2, errorsLast24h: 12, lastChecked: minsAgo(1), status: 'error' },
]

export const mockIntegrationErrors: Integration[] = [
  { id: uid(), customerId: 'cust-004', customerName: 'RealEstate Pro', type: 'HubSpot', status: 'error', lastSync: hoursAgo(1), errorMessage: 'OAuth token expired — requires reconnection' },
  { id: uid(), customerId: 'cust-004', customerName: 'RealEstate Pro', type: 'Twilio', status: 'error', lastSync: hoursAgo(4), errorMessage: 'Webhook delivery failed: 502 Bad Gateway' },
  { id: uid(), customerId: 'cust-010', customerName: 'Growth Agency Co.', type: 'GoHighLevel', status: 'error', lastSync: hoursAgo(2), errorMessage: 'API rate limit exceeded (429)' },
  { id: uid(), customerId: 'cust-022', customerName: 'Fusion Media Group', type: 'Webhook', status: 'error', lastSync: hoursAgo(6), errorMessage: 'Endpoint timeout after 30s' },
]

// ─── Audit Logs ──────────────────────────────────────────────────────────────
const ADMIN_NAMES = ['Osama Ahmed','Sarah Mitchell','James Okafor','Priya Nair','Lena Müller']
const AUDIT_ACTIONS = [
  { action: 'user.login', resourceType: 'AdminUser' },
  { action: 'organization.created', resourceType: 'Organization' },
  { action: 'organization.suspended', resourceType: 'Organization' },
  { action: 'plan.changed', resourceType: 'Subscription' },
  { action: 'payment.processed', resourceType: 'Invoice' },
  { action: 'refund.issued', resourceType: 'Payment' },
  { action: 'coupon.created', resourceType: 'Coupon' },
  { action: 'agent.updated', resourceType: 'Agent' },
  { action: 'announcement.published', resourceType: 'Announcement' },
  { action: 'impersonation.started', resourceType: 'Organization' },
  { action: 'feature_flag.toggled', resourceType: 'FeatureFlag' },
  { action: 'admin.invited', resourceType: 'AdminUser' },
]

export const mockAuditLogs: AuditLog[] = Array.from({ length: 80 }, (_, i) => {
  const entry = AUDIT_ACTIONS[i % AUDIT_ACTIONS.length]
  const customer = randItem(mockCustomers)
  return {
    id: uid(),
    timestamp: i < 10 ? hoursAgo(i * 2) : daysAgo(Math.floor(i / 4)),
    actor: randItem(ADMIN_NAMES),
    action: entry.action,
    resourceType: entry.resourceType,
    resourceId: customer.id,
    details: `${entry.action} on ${customer.name}`,
    ipAddress: `192.168.${randInt(1, 10)}.${randInt(1, 254)}`,
  }
})

// ─── Support Tickets ─────────────────────────────────────────────────────────
const TICKET_SUBJECTS = [
  'Agent not answering calls','CRM sync failing','How to add a second phone number',
  'Billing question — overage charges','Voice sounds robotic','Calendly integration not booking',
  'Outbound campaign not dialing','Need HIPAA compliance docs','Custom voice request',
  'API key for webhook','Export call transcripts','Account transfer to new owner',
]

export const mockSupportTickets: SupportTicket[] = TICKET_SUBJECTS.map((subject, i) => ({
  id: uid(),
  customerId: mockCustomers[i % mockCustomers.length].id,
  customerName: mockCustomers[i % mockCustomers.length].name,
  subject,
  status: i < 5 ? 'open' : i < 9 ? 'in-progress' : 'closed',
  priority: i < 3 ? 'high' : i < 8 ? 'medium' : 'low',
  createdAt: daysAgo(randInt(0, 14)),
  updatedAt: hoursAgo(randInt(1, 48)),
  assignedTo: i % 3 === 0 ? 'Osama Ahmed' : i % 3 === 1 ? 'Sarah Mitchell' : undefined,
  messages: [
    { sender: mockCustomers[i % mockCustomers.length].name, content: `Hi, ${subject.toLowerCase()}. Can you help?`, timestamp: daysAgo(2), isAdmin: false },
    { sender: 'Support Team', content: 'Thanks for reaching out! Looking into this now.', timestamp: daysAgo(1), isAdmin: true },
  ],
}))

// ─── Announcements ───────────────────────────────────────────────────────────
export const mockAnnouncements: Announcement[] = [
  { id: uid(), title: 'Scheduled Maintenance — April 30', body: 'Platform will be in maintenance mode from 2–4 AM UTC on April 30. No calls will be affected.', target: 'all', channels: ['in-app','email'], status: 'published', createdBy: 'Osama Ahmed', publishDate: daysAgo(2) },
  { id: uid(), title: 'New Feature: HITL Review Queue', body: 'Growth and Scale customers can now review AI-flagged calls in real time.', target: 'plan', targetValue: 'Growth', channels: ['in-app'], status: 'published', createdBy: 'Sarah Mitchell', publishDate: daysAgo(7) },
  { id: uid(), title: 'May Pricing Update Notice', body: 'Overage rates will be adjusted starting June 1. Your plan minimums remain unchanged.', target: 'all', channels: ['email'], status: 'scheduled', createdBy: 'Osama Ahmed', publishDate: daysAgo(-5) },
  { id: uid(), title: 'Q1 Platform Performance Report', body: '99.97% uptime, 142k+ minutes processed. Full report attached.', target: 'all', channels: ['email'], status: 'draft', createdBy: 'James Okafor', publishDate: '' },
]

// ─── Feature Flags ──────────────────────────────────────────────────────────
export const mockFeatureFlags: FeatureFlag[] = [
  { id: uid(), name: 'HITL Review Queue', codeName: 'hitl_review_queue', description: 'Enables human-in-the-loop review for flagged calls', status: true, target: 'plan', targetValue: 'Growth,Scale,Enterprise', createdAt: daysAgo(60), updatedAt: daysAgo(3) },
  { id: uid(), name: 'Outbound Campaigns v2', codeName: 'outbound_campaigns_v2', description: 'New campaign builder with A/B testing', status: false, target: 'global', createdAt: daysAgo(14), updatedAt: daysAgo(1) },
  { id: uid(), name: 'Real-Time Analytics Dashboard', codeName: 'realtime_analytics', description: 'Live call metrics streaming via WebSocket', status: true, target: 'plan', targetValue: 'Scale,Enterprise', createdAt: daysAgo(45), updatedAt: daysAgo(5) },
  { id: uid(), name: 'White-Label Portal', codeName: 'white_label_portal', description: 'Custom domain and branding for agency customers', status: true, target: 'plan', targetValue: 'Scale,Enterprise', createdAt: daysAgo(90), updatedAt: daysAgo(10) },
  { id: uid(), name: 'Zapier Integration Beta', codeName: 'zapier_integration_beta', description: 'Early access to Zapier webhooks', status: false, target: 'org', targetValue: 'cust-001,cust-003', createdAt: daysAgo(7), updatedAt: daysAgo(1) },
  { id: uid(), name: 'AI Call Scoring v3', codeName: 'ai_scoring_v3', description: 'Improved ML model for lead scoring (95% accuracy)', status: false, target: 'global', createdAt: daysAgo(3), updatedAt: daysAgo(0) },
  { id: uid(), name: 'Multi-Org Sub-accounts', codeName: 'multi_org_subaccounts', description: 'Agency customers can create sub-client accounts', status: true, target: 'plan', targetValue: 'Enterprise', createdAt: daysAgo(120), updatedAt: daysAgo(20) },
]

// ─── Admin Users ─────────────────────────────────────────────────────────────
export const mockAdminUsers: AdminUser[] = [
  { id: uid(), email: 'osama@techvera.global', name: 'Osama Ahmed', role: 'Super Admin', status: 'active', twoFAEnabled: true, lastLogin: hoursAgo(2) },
  { id: uid(), email: 'sarah@techvera.global', name: 'Sarah Mitchell', role: 'Ops', status: 'active', twoFAEnabled: true, lastLogin: hoursAgo(5) },
  { id: uid(), email: 'james@techvera.global', name: 'James Okafor', role: 'Support', status: 'active', twoFAEnabled: false, lastLogin: daysAgo(1) },
  { id: uid(), email: 'priya@techvera.global', name: 'Priya Nair', role: 'Ops', status: 'active', twoFAEnabled: true, lastLogin: daysAgo(2) },
  { id: uid(), email: 'lena@techvera.global', name: 'Lena Müller', role: 'Support', status: 'active', twoFAEnabled: false, lastLogin: daysAgo(3) },
  { id: uid(), email: 'dev@techvera.global', name: 'Dev Account', role: 'Read-Only', status: 'suspended', twoFAEnabled: false, lastLogin: daysAgo(30) },
]

// ─── Coupons ──────────────────────────────────────────────────────────────────
export const mockCoupons: Coupon[] = [
  { id: uid(), code: 'LAUNCH50', discountType: 'percentage', discountAmount: 50, usageLimit: 100, usageCount: 67, validFrom: daysAgo(90), validUntil: daysAgo(-30), status: 'active', description: 'Launch promotion — 50% off first 3 months' },
  { id: uid(), code: 'TECHVERA30', discountType: 'percentage', discountAmount: 30, usageLimit: 0, usageCount: 14, validFrom: daysAgo(60), validUntil: daysAgo(-60), status: 'active', description: 'Partner referral discount' },
  { id: uid(), code: 'GROWTH100', discountType: 'dollar', discountAmount: 100, usageLimit: 50, usageCount: 50, validFrom: daysAgo(180), validUntil: daysAgo(10), status: 'expired', description: '$100 off Growth plan upgrade' },
  { id: uid(), code: 'FREETRIAL14', discountType: 'free-trial', discountAmount: 14, usageLimit: 200, usageCount: 88, validFrom: daysAgo(120), validUntil: daysAgo(-90), status: 'active', description: 'Extended 14-day free trial' },
  { id: uid(), code: 'SCALE20', discountType: 'percentage', discountAmount: 20, usageLimit: 20, usageCount: 7, validFrom: daysAgo(30), validUntil: daysAgo(-60), status: 'active', description: '20% off Scale plan' },
]

// ─── Vendors ──────────────────────────────────────────────────────────────────
export const mockVendors: Vendor[] = [
  { id: uid(), name: 'Retell AI', status: 'connected', currentMonthSpend: 1387500, ytdSpend: 10234000, budgetAlert: 2000000, lastSynced: minsAgo(5), category: 'voice' },
  { id: uid(), name: 'Vapi', status: 'connected', currentMonthSpend: 598200, ytdSpend: 4123000, budgetAlert: 1000000, lastSynced: minsAgo(8), category: 'voice' },
  { id: uid(), name: 'ElevenLabs', status: 'connected', currentMonthSpend: 210000, ytdSpend: 1456000, budgetAlert: 500000, lastSynced: minsAgo(12), category: 'tts' },
  { id: uid(), name: 'Twilio', status: 'connected', currentMonthSpend: 145000, ytdSpend: 987000, budgetAlert: 300000, lastSynced: minsAgo(3), category: 'telephony' },
  { id: uid(), name: 'Telnyx', status: 'connected', currentMonthSpend: 89000, ytdSpend: 612000, budgetAlert: 200000, lastSynced: minsAgo(6), category: 'telephony' },
  { id: uid(), name: 'Stripe', status: 'connected', currentMonthSpend: 48200, ytdSpend: 321000, budgetAlert: 100000, lastSynced: minsAgo(1), category: 'payment' },
]

// ─── Voice Provider Usage ────────────────────────────────────────────────────
export const mockVendorUsage: VendorUsage[] = [
  { provider: 'Retell AI', minutes: 92500, costPerMinute: 0.15, totalCost: 13875, pct: 65 },
  { provider: 'Vapi', minutes: 49850, costPerMinute: 0.12, totalCost: 5982, pct: 35 },
]

// ─── Activity Feed ────────────────────────────────────────────────────────────
export const mockActivityFeed: ActivityEvent[] = [
  { id: uid(), type: 'signup', description: 'Acme Corp signed up on Growth plan', timestamp: minsAgo(2), customerName: 'Acme Corp', link: '/admin/customers/cust-001' },
  { id: uid(), type: 'upgrade', description: 'TechStartup Inc upgraded Starter → Growth', timestamp: minsAgo(15), customerName: 'TechStartup Inc', link: '/admin/customers/cust-002' },
  { id: uid(), type: 'error', description: 'HubSpot integration error for RealEstate Pro', timestamp: minsAgo(23), customerName: 'RealEstate Pro', link: '/admin/integrations' },
  { id: uid(), type: 'payment-failed', description: 'Stripe webhook failure — payment retry queued', timestamp: minsAgo(35), link: '/admin/usage' },
  { id: uid(), type: 'signup', description: 'GlobalServices LLC signed up on Scale plan', timestamp: hoursAgo(1), customerName: 'GlobalServices LLC', link: '/admin/customers/cust-003' },
  { id: uid(), type: 'addon', description: 'HealthCare Innovations added 3 extra concurrent lines', timestamp: hoursAgo(2), customerName: 'HealthCare Innovations', link: '/admin/customers/cust-005' },
  { id: uid(), type: 'payment-failed', description: 'Payment failed for Acme Corp — retrying in 24h', timestamp: hoursAgo(2), customerName: 'Acme Corp', link: '/admin/customers/cust-001' },
  { id: uid(), type: 'upgrade', description: 'Agencies United upgraded to Scale plan', timestamp: hoursAgo(3), customerName: 'Agencies United', link: '/admin/customers/cust-006' },
  { id: uid(), type: 'signup', description: 'FoodChain Inc signed up on Starter plan', timestamp: hoursAgo(4), customerName: 'FoodChain Inc', link: '/admin/customers/cust-007' },
  { id: uid(), type: 'error', description: 'Twilio integration error for RealEstate Pro', timestamp: hoursAgo(5), customerName: 'RealEstate Pro', link: '/admin/integrations' },
]

// ─── KPI Summary ─────────────────────────────────────────────────────────────
export const mockKPISummary = {
  mrr: 48250,
  mrrDelta: 8.2,
  activeCustomers: 87,
  activeCustomersDelta: 5,
  newSignupsThisWeek: 5,
  newSignupsDeltaPct: 20,
  minutesThisMonth: 142350,
  minutesDeltaPct: 12.4,
  platformMarginPct: 62.3,
  platformMarginDelta: 1.8,
  retellCost: 18950,
  retellCostDelta: 3.2,
}

// ─── Alert Flags ──────────────────────────────────────────────────────────────
export const mockAlerts = [
  { id: uid(), severity: 'warning' as const, message: '3 customers at 90%+ minute quota — consider proactive outreach', link: '/admin/customers', linkLabel: 'View customers' },
  { id: uid(), severity: 'danger' as const, message: 'Twilio integration failing for 2 customers', link: '/admin/integrations', linkLabel: 'Fix now' },
  { id: uid(), severity: 'danger' as const, message: 'Stripe webhook backlog — 47 pending events', link: '/admin/usage', linkLabel: 'Retry' },
]
