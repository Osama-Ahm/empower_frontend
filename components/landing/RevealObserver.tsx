'use client'

import { useEffect } from 'react'

export function RevealObserver() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          obs.unobserve(e.target)
        }
      })
    }, { threshold: 0.08 })

    const attach = () => {
      document.querySelectorAll('.reveal:not([data-obs])').forEach(el => {
        el.setAttribute('data-obs', '1')
        obs.observe(el)
      })
    }

    attach()
    const interval = setInterval(attach, 300)
    setTimeout(() => clearInterval(interval), 12000)

    return () => { obs.disconnect(); clearInterval(interval) }
  }, [])

  return null
}
