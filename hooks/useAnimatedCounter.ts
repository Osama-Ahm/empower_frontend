'use client'

import { useEffect, useRef, useState } from 'react'

interface UseAnimatedCounterOptions {
  duration?: number
  startOnMount?: boolean
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4)
}

export function useAnimatedCounter(
  targetValue: number,
  options: UseAnimatedCounterOptions = {}
) {
  const { duration = 1200, startOnMount = true } = options

  const [value, setValue] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const animationRef = useRef<number | null>(null)
  const previousValue = useRef(0)

  const animate = (target: number) => {
    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setValue(target)
      previousValue.current = target
      return
    }

    setIsAnimating(true)
    const startValue = previousValue.current
    const startTime = performance.now()
    const diff = target - startValue

    const run = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = easeOutQuart(progress)
      
      const currentValue = startValue + (diff * easedProgress)
      setValue(currentValue)

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(run)
      } else {
        previousValue.current = target
        setIsAnimating(false)
      }
    }

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }
    animationRef.current = requestAnimationFrame(run)
  }

  useEffect(() => {
    if (startOnMount) {
      animate(targetValue)
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [targetValue, startOnMount])

  return {
    value,
    isAnimating,
    start: () => animate(targetValue),
    reset: () => {
      setValue(0)
      previousValue.current = 0
    },
  }
}
