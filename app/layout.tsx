import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Empower AI 365 — AI Voice Agents for Your Business',
  description: 'Deploy white-labeled AI voice agents that handle calls, book appointments, qualify leads, and run outbound campaigns — 24/7.',
  keywords: ['AI voice agent', 'voice AI', 'call automation', 'lead qualification', 'appointment booking', 'outbound campaigns'],
  authors: [{ name: 'Empower AI 365' }],
  creator: 'Empower AI 365',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://empowerai365.com',
    siteName: 'Empower AI 365',
    title: 'Empower AI 365 — AI Voice Agents for Your Business',
    description: 'Deploy white-labeled AI voice agents that handle calls, book appointments, qualify leads, and run outbound campaigns — 24/7.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Empower AI 365 — AI Voice Agents for Your Business',
    description: 'Deploy white-labeled AI voice agents that handle calls, book appointments, qualify leads, and run outbound campaigns — 24/7.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0A0F',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="font-sans antialiased">
        {/* Page-level ambient background — fixed so it never clips at section edges */}
        <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden" aria-hidden="true">
          <div
            className="absolute w-[900px] h-[900px] rounded-full animate-blob-drift-1 -top-72 -left-56"
            style={{ background: 'radial-gradient(circle, rgba(91,95,239,0.09) 0%, transparent 65%)' }}
          />
          <div
            className="absolute w-[750px] h-[750px] rounded-full animate-blob-drift-2 -bottom-72 -right-56"
            style={{ background: 'radial-gradient(circle, rgba(0,217,165,0.07) 0%, transparent 65%)', animationDelay: '-13s' }}
          />
          <div
            className="absolute w-[600px] h-[600px] rounded-full animate-blob-drift-3 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 65%)', animationDelay: '-22s' }}
          />
        </div>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
