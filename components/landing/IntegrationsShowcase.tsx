'use client'

import type { ReactNode } from 'react'

// react-icons/si — covers most brands
import {
  SiHubspot, SiSalesforce, SiGooglecalendar, SiCalendly,
  SiTwilio, SiSlack, SiWhatsapp, SiZapier, SiStripe,
} from 'react-icons/si'

// @lobehub/icons — Zapier and n8n as full React components
import { Zapier as LobehubZapier, N8n as LobehubN8n } from '@lobehub/icons'

// Custom SVG icons — not in any icon library
function OutlookIcon({ size, color }: { size: number; color: string }) {
  // Outlook envelope icon
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  )
}



function TelnyxIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 1C6.48 1 2 5.48 2 11s4.48 10 10 10 10-4.48 10-10S17.52 1 12 1zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-13c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z" />
    </svg>
  )
}

interface IntegrationDef {
  id: string
  name: string
  placeholderColor: string
  icon: ReactNode | null
}

const color = 'white'
const iconSize = 36

const INTEGRATIONS: IntegrationDef[] = [
  {
    id: 'hubspot',
    name: 'HubSpot',
    placeholderColor: '#FF7A59',
    icon: <SiHubspot size={iconSize} color={color} />,
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    placeholderColor: '#00A1E0',
    icon: <SiSalesforce size={iconSize} color={color} />,
  },
  {
    id: 'google-calendar',
    name: 'Google Calendar',
    placeholderColor: '#4285F4',
    icon: <SiGooglecalendar size={iconSize} color={color} />,
  },
  {
    id: 'calendly',
    name: 'Calendly',
    placeholderColor: '#006BFF',
    icon: <SiCalendly size={iconSize} color={color} />,
  },
  {
    id: 'outlook',
    name: 'Outlook 365',
    placeholderColor: '#0078D4',
    icon: <OutlookIcon size={iconSize} color={color} />,
  },
  {
    id: 'twilio',
    name: 'Twilio',
    placeholderColor: '#F22F46',
    icon: <SiTwilio size={iconSize} color={color} />,
  },
  {
    id: 'telnyx',
    name: 'Telnyx',
    placeholderColor: '#00C05B',
    icon: <TelnyxIcon size={iconSize} color={color} />,
  },
  {
    id: 'slack',
    name: 'Slack',
    placeholderColor: '#4A154B',
    icon: <SiSlack size={iconSize} color={color} />,
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    placeholderColor: '#25D366',
    icon: <SiWhatsapp size={iconSize} color={color} />,
  },
  {
    id: 'zapier',
    name: 'Zapier',
    placeholderColor: '#FF4A00',
    icon: <LobehubZapier size={iconSize} color={color} />,
  },
  {
    id: 'n8n',
    name: 'n8n',
    placeholderColor: '#EA4B71',
    icon: <LobehubN8n size={iconSize} color={color} />,
  },
  {
    id: 'stripe',
    name: 'Stripe',
    placeholderColor: '#635BFF',
    icon: <SiStripe size={iconSize} color={color} />,
  },
]

function LogoCard({ item }: { item: IntegrationDef }) {
  const initials = item.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

  return (
    <figure
      aria-label={`${item.name} integration`}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        padding: '20px 18px', borderRadius: 16,
        background: 'var(--surface)', border: '1px solid var(--border)',
        minWidth: 250, flexShrink: 0, margin: 0, cursor: 'default',
        transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s cubic-bezier(0.16,1,0.3,1)',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget
        el.style.borderColor = 'rgba(45,212,191,0.4)'
        el.style.boxShadow = '0 0 24px rgba(45,212,191,0.1)'
        el.style.transform = 'translateY(-4px)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget
        el.style.borderColor = 'var(--border)'
        el.style.boxShadow = 'none'
        el.style.transform = 'translateY(0)'
      }}
    >
      <div style={{
        width: 52, height: 52, borderRadius: 12,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: item.icon ? 'transparent' : item.placeholderColor,
        flexShrink: 0,
      }}>
        {item.icon ?? (
          <span style={{
            fontFamily: 'var(--fh)', fontWeight: 700, fontSize: 18, color: 'white', letterSpacing: '0.04em',
          }}>
            {initials}
          </span>
        )}
      </div>
      <figcaption style={{
        fontSize: 16, fontWeight: 500, color: 'var(--text2)',
        letterSpacing: '0.02em', textAlign: 'center',
        maxWidth: 80, lineHeight: 1.3,
      }}>
        {item.name}
      </figcaption>
    </figure>
  )
}

function MarqueeRow({ items, reverse }: { items: IntegrationDef[]; reverse?: boolean }) {
  const doubled = [...items, ...items]
  return (
    <div className="marquee-row" style={{ display: 'flex', overflow: 'hidden' }} aria-hidden="true">
      <div
        className={reverse ? 'animate-marquee-reverse' : 'animate-marquee'}
        style={{ display: 'flex', gap: 12, paddingRight: 12, willChange: 'transform' }}
      >
        {doubled.map((item, i) => (
          <LogoCard key={`${item.id}-${i}`} item={item} />
        ))}
      </div>
    </div>
  )
}

export function IntegrationsShowcase() {
  return (
    <section
      aria-label="Integration partners"
      style={{ padding: '100px 0 50px 0', background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}
    >
      <div style={{ textAlign: 'center', marginBottom: 48, padding: '0 40px' }}>
        <p className="lp-label reveal">Integrations</p>
        <h2 className="lp-title reveal reveal-d1" style={{ marginBottom: 12 }}>
          Plugs into your existing stack
        </h2>
        <p className="lp-sub reveal reveal-d2" style={{ margin: '0 auto' }}>
          Connect instantly to the tools your team already uses — CRM, calendar, telephony, and more.
        </p>
      </div>

      <div className="marquee-wrapper reveal reveal-d3" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <MarqueeRow items={INTEGRATIONS} />
      </div>

      <div className="reveal reveal-d4" style={{
        display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap',
        marginTop: 40, padding: '0 40px',
      }}>
        {['CRM', 'Calendar', 'Telephony', 'Messaging', 'Automation'].map(cat => (
          <span key={cat} style={{
            padding: '5px 14px', borderRadius: 100, fontSize: 12, fontWeight: 500,
            border: '1px solid var(--borderl)', color: 'var(--text3)', fontFamily: 'var(--fb)',
          }}>{cat}</span>
        ))}
      </div>
    </section>
  )
}
