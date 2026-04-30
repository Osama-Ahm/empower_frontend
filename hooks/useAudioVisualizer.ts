'use client'

import { useEffect, useRef, useState } from 'react'

interface UseAudioVisualizerOptions {
  fftSize?: number
  smoothingTimeConstant?: number
}

export function useAudioVisualizer(options: UseAudioVisualizerOptions = {}) {
  const { fftSize = 256, smoothingTimeConstant = 0.8 } = options

  const [isActive, setIsActive] = useState(false)
  const [frequencyData, setFrequencyData] = useState<number[]>([])
  const [error, setError] = useState<string | null>(null)
  
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const animationRef = useRef<number | null>(null)

  const start = async () => {
    try {
      setError(null)
      
      // Request microphone permission
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream

      // Create audio context
      audioContextRef.current = new AudioContext()
      analyserRef.current = audioContextRef.current.createAnalyser()
      analyserRef.current.fftSize = fftSize
      analyserRef.current.smoothingTimeConstant = smoothingTimeConstant

      // Connect microphone to analyser
      const source = audioContextRef.current.createMediaStreamSource(stream)
      source.connect(analyserRef.current)

      setIsActive(true)

      // Start animation loop
      const bufferLength = analyserRef.current.frequencyBinCount
      const dataArray = new Uint8Array(bufferLength)

      const updateFrequencyData = () => {
        if (!analyserRef.current) return

        analyserRef.current.getByteFrequencyData(dataArray)
        setFrequencyData(Array.from(dataArray).map(v => v / 255))

        animationRef.current = requestAnimationFrame(updateFrequencyData)
      }

      updateFrequencyData()
    } catch (err) {
      setError('Microphone access denied')
      console.error('Audio visualizer error:', err)
    }
  }

  const stop = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
    }

    if (audioContextRef.current) {
      audioContextRef.current.close()
    }

    setIsActive(false)
    setFrequencyData([])
  }

  useEffect(() => {
    return () => {
      stop()
    }
  }, [])

  return {
    isActive,
    frequencyData,
    error,
    start,
    stop,
    toggle: () => (isActive ? stop() : start()),
  }
}
