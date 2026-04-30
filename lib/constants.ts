import { 
  Phone, 
  MessageSquare, 
  Calendar, 
  Target, 
  Megaphone, 
  RefreshCw, 
  Globe, 
  FileText,
  UserPlus,
  Settings2,
  Zap,
  Layers,
  Headphones,
  Award,
  BookOpen,
  Link,
  type LucideIcon
} from 'lucide-react'

export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'Resources', href: '#resources' },
]

export interface FeatureData {
  icon: LucideIcon
  accent: string
  title: string
  description: string
  stat: string
}

export const FEATURES_DATA: FeatureData[] = [
  {
    icon: Phone,
    accent: '#5B5FEF',
    title: '24/7 Autonomous Answering',
    description: 'Every call answered instantly at any hour. Zero hold music, zero missed opportunities.',
    stat: 'Always On',
  },
  {
    icon: MessageSquare,
    accent: '#00D9A5',
    title: 'Human-Like Conversation',
    description: 'Natural turn-taking with interruption management and full context retained across the call.',
    stat: '< 800ms latency',
  },
  {
    icon: Calendar,
    accent: '#8B5CF6',
    title: 'Real-Time Booking',
    description: 'Books, reschedules, and cancels appointments mid-call via Google, Calendly, and Outlook.',
    stat: 'Live calendar sync',
  },
  {
    icon: Target,
    accent: '#F59E0B',
    title: 'Lead Qualification',
    description: 'Pre-defined questioning scores leads by intent with instant team notifications.',
    stat: '0–100 lead scoring',
  },
  {
    icon: Megaphone,
    accent: '#EC4899',
    title: 'Outbound Campaigns',
    description: 'Dials from contact lists, leaves voicemails, and schedules callbacks automatically.',
    stat: 'Bulk dialing',
  },
  {
    icon: RefreshCw,
    accent: '#00D9A5',
    title: 'CRM Synchronization',
    description: 'Pushes leads, notes, and call outcomes to HubSpot, Salesforce, or GoHighLevel automatically.',
    stat: '3 CRMs supported',
  },
  {
    icon: Globe,
    accent: '#5B5FEF',
    title: 'Multilingual Support',
    description: 'Full production quality in English, Arabic, Spanish, and French. 30+ languages available.',
    stat: '30+ languages',
  },
  {
    icon: FileText,
    accent: '#8B5CF6',
    title: 'Smart Call Summaries',
    description: 'Word-for-word transcripts plus AI summaries of intent, outcome, and sentiment per call.',
    stat: 'Auto-generated',
  },
]

export interface PlanFeature {
  text: string
  included: boolean
}

export interface PlanData {
  name: string
  monthlyPrice: number | null
  annualPrice: number | null
  description: string
  features: PlanFeature[]
  highlighted: boolean
  ctaText: string
}

export const PLANS_DATA: PlanData[] = [
  {
    name: 'Starter',
    monthlyPrice: 99,
    annualPrice: 79,
    description: 'Perfect for small businesses getting started with AI voice agents.',
    features: [
      { text: '500 minutes/month', included: true },
      { text: '5 concurrent lines', included: true },
      { text: '1 AI agent', included: true },
      { text: '1 knowledge base', included: true },
      { text: 'Basic CRM integration', included: true },
      { text: '1 language', included: true },
      { text: 'Human-in-the-loop', included: false },
      { text: 'Priority support', included: false },
    ],
    highlighted: false,
    ctaText: 'Get Started',
  },
  {
    name: 'Growth',
    monthlyPrice: 299,
    annualPrice: 239,
    description: 'For growing teams that need more power and flexibility.',
    features: [
      { text: '2,000 minutes/month', included: true },
      { text: '20 concurrent lines', included: true },
      { text: '5 AI agents', included: true },
      { text: '10 knowledge bases', included: true },
      { text: 'All CRM integrations', included: true },
      { text: '4 languages', included: true },
      { text: 'Human-in-the-loop', included: true },
      { text: 'Priority support', included: false },
    ],
    highlighted: true,
    ctaText: 'Start Free Trial',
  },
  {
    name: 'Scale',
    monthlyPrice: 799,
    annualPrice: 639,
    description: 'For enterprises with high-volume call requirements.',
    features: [
      { text: '6,000 minutes/month', included: true },
      { text: '50 concurrent lines', included: true },
      { text: 'Unlimited AI agents', included: true },
      { text: 'Unlimited knowledge bases', included: true },
      { text: 'All CRM integrations', included: true },
      { text: 'All languages', included: true },
      { text: 'Human-in-the-loop', included: true },
      { text: 'Priority support', included: true },
    ],
    highlighted: false,
    ctaText: 'Get Started',
  },
  {
    name: 'Enterprise',
    monthlyPrice: null,
    annualPrice: null,
    description: 'Custom solutions for large organizations with specific needs.',
    features: [
      { text: 'Custom minutes', included: true },
      { text: 'Unlimited concurrent lines', included: true },
      { text: 'Unlimited AI agents', included: true },
      { text: 'Unlimited knowledge bases', included: true },
      { text: 'All CRM integrations', included: true },
      { text: 'All languages', included: true },
      { text: 'Dedicated support + SLA', included: true },
      { text: 'White-label sub-clients', included: true },
    ],
    highlighted: false,
    ctaText: 'Talk to Sales',
  },
]

export interface AddOnData {
  icon: LucideIcon
  name: string
  price: string
  comingSoon?: boolean
}

export const ADDONS_DATA: AddOnData[] = [
  { icon: Layers, name: 'Extra Concurrent Lines', price: '$8/line/mo' },
  { icon: Phone, name: 'Extra Phone Number', price: '$2/number/mo' },
  { icon: Headphones, name: 'Premium Voice Pack', price: '$20/mo' },
  { icon: Globe, name: 'Extra Language', price: '$15/lang/mo' },
  { icon: Zap, name: 'Priority Support', price: '$49/mo' },
  { icon: Award, name: 'White-label Branding', price: '$99/mo' },
  { icon: BookOpen, name: 'Extra Knowledge Base', price: '$8/KB/mo' },
  { icon: Link, name: 'Zapier Integration', price: 'Coming Soon', comingSoon: true },
]

export interface UseCaseData {
  headline: string
  bullets: string[]
  mockData: {
    title: string
    details: string[]
  }
}

export const USE_CASES_DATA: Record<string, UseCaseData> = {
  'Real Estate': {
    headline: 'Close More Deals, Faster',
    bullets: [
      'Never miss a buyer inquiry',
      'Qualify leads before your team spends a minute',
      'Book property tours automatically',
      'Follow up with every unsold lead on autopilot',
    ],
    mockData: {
      title: 'Lead Qualified',
      details: [
        'John Smith',
        'Interest: 3BR in Austin',
        'Score: 87/100',
        'Action: Tour booked for Friday 2PM',
      ],
    },
  },
  'Healthcare': {
    headline: 'Better Patient Care, Less Admin',
    bullets: [
      'Handle appointment requests 24/7',
      'Answer FAQs without staff involvement',
      'Send automated reminders to reduce no-shows',
      'Triage urgency and route to the right team',
    ],
    mockData: {
      title: 'Appointment Scheduled',
      details: [
        'Maria Garcia',
        'Type: Annual Checkup',
        'Urgency: Routine',
        'Scheduled: Monday 10AM',
      ],
    },
  },
  'E-Commerce': {
    headline: 'Turn Calls Into Revenue',
    bullets: [
      'Handle order status and return calls instantly',
      'Upsell during post-purchase follow-up calls',
      'Run win-back campaigns on lapsed customers',
      'Capture leads from abandoned cart calls',
    ],
    mockData: {
      title: 'Order Support Resolved',
      details: [
        'Order #45892',
        'Issue: Delivery Status',
        'Resolution: Tracking Sent',
        'Upsell: Premium Shipping Offered',
      ],
    },
  },
  'Agencies': {
    headline: 'Scale Your Agency Revenue',
    bullets: [
      'Resell voice AI under your own brand',
      'Manage multiple clients from one dashboard',
      'Generate recurring revenue from every client',
      'No AI infrastructure to build or maintain',
    ],
    mockData: {
      title: 'Client Dashboard',
      details: [
        'Active Clients: 24',
        'Total Calls: 12,450',
        'Revenue: $8,760/mo',
        'Avg. CSAT: 4.8/5',
      ],
    },
  },
  'Restaurants': {
    headline: 'Never Miss a Reservation',
    bullets: [
      'Take reservations and answer menu questions 24/7',
      'Handle high call volume during peak hours',
      'Automated reminder calls reduce no-shows',
      'Run re-engagement campaigns for loyal customers',
    ],
    mockData: {
      title: 'Reservation Confirmed',
      details: [
        'Guest: David Chen',
        'Party Size: 4',
        'Time: Saturday 7PM',
        'Reminder: Sent 24h before',
      ],
    },
  },
  'Finance': {
    headline: 'Qualify Leads, Compliantly',
    bullets: [
      'Qualify loan applicants before advisor time',
      'Answer product FAQs instantly',
      'Schedule consultations automatically',
      'Run compliant follow-up campaigns',
    ],
    mockData: {
      title: 'Lead Pre-Qualified',
      details: [
        'Alex Thompson',
        'Product: Home Loan',
        'Income Verified: Yes',
        'Next: Advisor Call Scheduled',
      ],
    },
  },
}

export const USE_CASE_TABS = Object.keys(USE_CASES_DATA)

export interface TestimonialData {
  quote: string
  author: string
  role: string
  company: string
}

export const TESTIMONIALS_DATA: TestimonialData[] = [
  {
    quote: 'Our inbound call volume dropped by 60% on our human agents within 2 weeks. The AI handles everything with a naturalness our customers haven\'t questioned.',
    author: 'Sarah Mitchell',
    role: 'Operations Director',
    company: 'Apex Real Estate',
  },
  {
    quote: 'We went live in 4 days. The outbound campaign feature alone recovered $40k in lapsed client revenue in the first month.',
    author: 'James Okafor',
    role: 'Founder',
    company: 'Growth Agency Co.',
  },
  {
    quote: 'White-labeling meant we could present this as our own product. Our clients don\'t know it\'s AI — they think we built it ourselves.',
    author: 'Priya Nair',
    role: 'CEO',
    company: 'Velocity Digital',
  },
]

export interface HowItWorksStep {
  icon: LucideIcon
  number: string
  title: string
  description: string
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    icon: UserPlus,
    number: '01',
    title: 'Sign Up & Configure',
    description: 'Choose your plan, upload your knowledge base, and select a voice. Takes minutes.',
  },
  {
    icon: Settings2,
    number: '02',
    title: 'We Build Your Agent',
    description: 'Our team configures your Retell-powered voice agent — CRM, calendar, phone number, everything.',
  },
  {
    icon: Zap,
    number: '03',
    title: 'Go Live & Scale',
    description: 'Your agent handles every call from day one. Real-time analytics and continuous improvement built in.',
  },
]

export const TRUST_COMPANIES = [
  'AgencyOne',
  'TechCorp',
  'RealEstate Pro',
  'HealthFirst',
  'GrowthLabs',
  'FinanceHub',
]

export const DEMO_TRANSCRIPT = [
  { speaker: 'Agent', text: 'Hi, thanks for calling Empower AI 365. How can I help you today?' },
  { speaker: 'You', text: 'Hi, I\'m interested in learning more about your voice AI agents.' },
  { speaker: 'Agent', text: 'Great! Our AI voice agents can handle inbound calls, qualify leads, and book appointments 24/7. What industry are you in?' },
  { speaker: 'You', text: 'I run a real estate agency with about 15 agents.' },
  { speaker: 'Agent', text: 'Perfect! Real estate is one of our most popular use cases. We can help you never miss a buyer inquiry and automatically book property tours. Would you like to schedule a demo with our team?' },
]

export const FOOTER_LINKS = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Use Cases', href: '#use-cases' },
    { label: 'Changelog', href: '#' },
    { label: 'Roadmap', href: '#' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  Resources: [
    { label: 'Documentation', href: '#' },
    { label: 'API Reference', href: '#' },
    { label: 'Help Center', href: '#' },
    { label: 'Status', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'DPA', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
}
