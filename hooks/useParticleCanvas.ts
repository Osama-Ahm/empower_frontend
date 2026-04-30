'use client'

import { useEffect, useRef, useCallback } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  opacity: number
}

interface UseParticleCanvasOptions {
  particleCount?: number
  connectionDistance?: number
  repelDistance?: number
  particleSpeed?: number
}

export function useParticleCanvas(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  options: UseParticleCanvasOptions = {}
) {
  const {
    particleCount = 120,
    connectionDistance = 80,
    repelDistance = 120,
    particleSpeed = 0.3,
  } = options

  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const animationRef = useRef<number | null>(null)
  const isVisibleRef = useRef(true)

  const initParticles = useCallback((width: number, height: number) => {
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * particleSpeed * 2,
      vy: (Math.random() - 0.5) * particleSpeed * 2,
      radius: Math.random() * 1 + 1,
      opacity: Math.random() * 0.3 + 0.3,
    }))
  }, [particleCount, particleSpeed])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * window.devicePixelRatio
      canvas.height = rect.height * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      initParticles(rect.width, rect.height)
    }

    resizeCanvas()

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    const handleVisibilityChange = () => {
      isVisibleRef.current = !document.hidden
    }

    const handleDocumentMouseLeave = (e: MouseEvent) => {
      if (e.relatedTarget === null) {
        mouseRef.current = { x: -1000, y: -1000 }
      }
    }

    const animate = () => {
      if (!isVisibleRef.current) {
        animationRef.current = requestAnimationFrame(animate)
        return
      }

      const rect = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, rect.width, rect.height)

      const particles = particlesRef.current
      const mouse = mouseRef.current

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        // Mouse attract effect — nearest stars drift toward cursor
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < repelDistance && dist > 0) {
          const force = (repelDistance - dist) / repelDistance * 0.025
          p.vx += (dx / dist) * force
          p.vy += (dy / dist) * force
        }

        // Apply velocity
        p.x += p.vx
        p.y += p.vy

        // Apply friction
        p.vx *= 0.99
        p.vy *= 0.99

        // Bounce off edges
        if (p.x < 0 || p.x > rect.width) p.vx *= -1
        if (p.y < 0 || p.y > rect.height) p.vy *= -1

        // Keep in bounds
        p.x = Math.max(0, Math.min(rect.width, p.x))
        p.y = Math.max(0, Math.min(rect.height, p.y))

        // Draw particle
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`
        ctx.fill()

        // Draw particle-to-particle connections
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx2 = p.x - p2.x
          const dy2 = p.y - p2.y
          const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2)

          if (dist2 < connectionDistance) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.08 * (1 - dist2 / connectionDistance)})`
            ctx.stroke()
          }
        }

        // Draw cursor-to-particle connections when close
        if (dist < repelDistance && dist > 0) {
          const alpha = (1 - dist / repelDistance) * 0.35
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.strokeStyle = `rgba(91, 95, 239, ${alpha})`
          ctx.lineWidth = 0.5
          ctx.stroke()
          ctx.lineWidth = 1
        }
      }

      // Draw cursor glow
      if (mouse.x > 0 && mouse.y > 0) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, repelDistance * 0.6)
        grad.addColorStop(0, 'rgba(91, 95, 239, 0.07)')
        grad.addColorStop(1, 'rgba(91, 95, 239, 0)')
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, repelDistance * 0.6, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('resize', resizeCanvas)
    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleDocumentMouseLeave)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleDocumentMouseLeave)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [canvasRef, initParticles, connectionDistance, repelDistance])
}
