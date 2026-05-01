export type IntegrationCategory = 'crm' | 'calendar' | 'telephony' | 'messaging' | 'automation'

export interface Integration {
  id: string
  name: string
  category: IntegrationCategory
  domain?: string
  simpleiconsSlug?: string
  placeholderColor: string
  description: string
}

export const INTEGRATIONS: Integration[] = [
  {
    id: 'hubspot',
    name: 'HubSpot',
    category: 'crm',
    domain: 'hubspot.com',
    simpleiconsSlug: 'hubspot',
    placeholderColor: '#FF7A59',
    description: 'Auto lead creation, deal syncing, activity logging',
  },
  {
    id: 'gohighlevel',
    name: 'GoHighLevel',
    category: 'crm',
    domain: 'gohighlevel.com',
    placeholderColor: '#4FC3F7',
    description: 'Contact push, opportunity creation, SMS automation',
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    category: 'crm',
    domain: 'salesforce.com',
    simpleiconsSlug: 'salesforce',
    placeholderColor: '#00A1E0',
    description: 'Lead gen, activity logging, pipeline management',
  },
  {
    id: 'google-calendar',
    name: 'Google Calendar',
    category: 'calendar',
    domain: 'calendar.google.com',
    simpleiconsSlug: 'googlecalendar',
    placeholderColor: '#4285F4',
    description: 'Live availability checks, automatic event creation',
  },
  {
    id: 'calendly',
    name: 'Calendly',
    category: 'calendar',
    domain: 'calendly.com',
    simpleiconsSlug: 'calendly',
    placeholderColor: '#006BFF',
    description: 'Sync schedules, create bookable events mid-call',
  },
  {
    id: 'outlook',
    name: 'Outlook 365',
    category: 'calendar',
    domain: 'microsoft.com',
    simpleiconsSlug: 'microsoftoutlook',
    placeholderColor: '#0078D4',
    description: 'Calendar sync for Microsoft environments',
  },
  {
    id: 'twilio',
    name: 'Twilio',
    category: 'telephony',
    domain: 'twilio.com',
    simpleiconsSlug: 'twilio',
    placeholderColor: '#F22F46',
    description: 'Inbound/outbound voice, voicemail detection, SIP',
  },
  {
    id: 'telnyx',
    name: 'Telnyx',
    category: 'telephony',
    domain: 'telnyx.com',
    placeholderColor: '#00C05B',
    description: 'SIP provider alternative, BYOC carrier support',
  },
  {
    id: 'slack',
    name: 'Slack',
    category: 'messaging',
    domain: 'slack.com',
    simpleiconsSlug: 'slack',
    placeholderColor: '#4A154B',
    description: 'Team notifications and real-time alerts',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    category: 'messaging',
    domain: 'whatsapp.com',
    simpleiconsSlug: 'whatsapp',
    placeholderColor: '#25D366',
    description: 'Multi-channel conversation continuity',
  },
  {
    id: 'zapier',
    name: 'Zapier',
    category: 'automation',
    domain: 'zapier.com',
    simpleiconsSlug: 'zapier',
    placeholderColor: '#FF4A00',
    description: '6,000+ downstream integrations',
  },
  {
    id: 'n8n',
    name: 'n8n',
    category: 'automation',
    domain: 'n8n.io',
    simpleiconsSlug: 'n8n',
    placeholderColor: '#EA4B71',
    description: 'Self-hosted workflow automation',
  },
  {
    id: 'stripe',
    name: 'Stripe',
    category: 'automation',
    domain: 'stripe.com',
    simpleiconsSlug: 'stripe',
    placeholderColor: '#635BFF',
    description: 'Payments and billing automation',
  },
]

export const CATEGORY_LABELS: Record<IntegrationCategory, string> = {
  crm: 'CRM',
  calendar: 'Calendar',
  telephony: 'Telephony',
  messaging: 'Messaging',
  automation: 'Automation',
}
