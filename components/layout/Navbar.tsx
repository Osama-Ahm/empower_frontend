'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '@/lib/constants'
import { cn } from '@/lib/utils'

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
      {/* Center dot */}
      <circle cx="16" cy="16" r="3" fill="white" />
      {/* Orbital rings */}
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

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-[rgba(10,10,15,0.85)] backdrop-blur-[20px] border-b border-border-subtle'
          : 'bg-transparent'
      )}
    >
      <nav className="flex items-center justify-between px-6 md:px-12 h-16 max-w-7xl mx-auto">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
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

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="px-4 py-2 text-sm text-text-primary border border-border-subtle rounded-full hover:border-accent-primary transition-colors duration-200"
          >
            Login
          </a>
          <a
            href="#"
            className="px-5 py-2 text-sm font-semibold text-white rounded-full bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] hover:opacity-90 hover:shadow-[0_0_40px_rgba(91,95,239,0.35)] transition-all duration-200"
          >
            Start Free Trial
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-bg-base border-b border-border-subtle overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-base text-text-secondary hover:text-text-primary transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-border-subtle">
                <a
                  href="#"
                  className="px-4 py-2.5 text-sm text-text-primary border border-border-subtle rounded-full text-center hover:border-accent-primary transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </a>
                <a
                  href="#"
                  className="px-5 py-2.5 text-sm font-semibold text-white rounded-full bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] text-center hover:opacity-90 transition-all duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Start Free Trial
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
