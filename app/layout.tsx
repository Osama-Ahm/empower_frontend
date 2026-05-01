import type { Metadata, Viewport } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  title: 'Empower AI 365 — AI Voice Agents for Every Business',
  description: 'Deploy intelligent voice agents available 24/7, fluent in 30+ languages, with zero technical overhead.',
  keywords: ['AI voice agent', 'voice AI', 'call automation', 'lead qualification', 'appointment booking', 'outbound campaigns'],
  authors: [{ name: 'Empower AI 365' }],
  creator: 'Empower AI 365',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://empowerai365.com',
    siteName: 'Empower AI 365',
    title: 'Empower AI 365 — AI Voice Agents for Every Business',
    description: 'Deploy intelligent voice agents available 24/7, fluent in 30+ languages, with zero technical overhead.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Empower AI 365 — AI Voice Agents for Every Business',
    description: 'Deploy intelligent voice agents available 24/7, fluent in 30+ languages, with zero technical overhead.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body style={{
        background: 'var(--bg)',
        color: 'var(--text)',
        fontFamily: 'var(--fb)',
        WebkitFontSmoothing: 'antialiased',
        overflowX: 'hidden',
        lineHeight: '1.65',
      }}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
