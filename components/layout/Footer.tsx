'use client'

import { Twitter, Linkedin, Youtube } from 'lucide-react'
import { FOOTER_LINKS } from '@/lib/constants'

function AtomLogo() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flex-shrink-0"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="3" fill="white" />
      <ellipse
        cx="16"
        cy="16"
        rx="12"
        ry="5"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
        transform="rotate(0 16 16)"
      />
      <ellipse
        cx="16"
        cy="16"
        rx="12"
        ry="5"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
        transform="rotate(60 16 16)"
      />
      <ellipse
        cx="16"
        cy="16"
        rx="12"
        ry="5"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
        transform="rotate(120 16 16)"
      />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border-subtle py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-3 mb-4">
              <AtomLogo />
              <div className="flex flex-col">
                <span className="text-text-primary font-extrabold tracking-[-0.02em] text-sm">
                  EMPOWER AI 365
                </span>
                <span className="text-[10px] tracking-widest text-text-secondary">
                  EMPOWER THE PEOPLE
                </span>
              </div>
            </a>
            <p className="text-sm text-text-secondary max-w-xs mb-6 leading-relaxed">
              Deploy white-labeled AI voice agents that handle calls, book appointments, 
              qualify leads, and run outbound campaigns — 24/7.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="text-text-secondary hover:text-accent-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="text-text-secondary hover:text-accent-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="text-text-secondary hover:text-accent-primary transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-text-primary mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Strip */}
        <div className="border-t border-border-subtle mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">
            &copy; 2025 Empower AI 365. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-text-muted hover:text-text-secondary transition-colors"
            >
              Cookie Preferences
            </a>
            <span className="text-xs text-text-muted">
              Powered with <span className="text-accent-danger">&hearts;</span> by Techvera Global
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
