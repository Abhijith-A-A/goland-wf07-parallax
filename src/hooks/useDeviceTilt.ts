import { useEffect, useState, useCallback } from 'react'

/**
 * Optional permission-gated mobile DeviceOrientationEvent tilt hook (iOS 13+ compliant).
 * Falls back instantly to zero tilt / smooth scroll+touch parallax when unsupported or denied.
 */
export function useDeviceTilt() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [enabled, setEnabled] = useState(false)
  const [supported, setSupported] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isCoarse = window.matchMedia('(pointer: coarse)').matches
    const hasAPI = 'DeviceOrientationEvent' in window
    setSupported(isCoarse && hasAPI)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const handler = (e: DeviceOrientationEvent) => {
      const gx = Math.max(-25, Math.min(25, e.gamma ?? 0)) / 25
      const by = Math.max(-25, Math.min(25, (e.beta ?? 45) - 45)) / 25
      setTilt({ x: gx * 0.7, y: -by * 0.5 })
    }
    window.addEventListener('deviceorientation', handler, { passive: true })
    return () => window.removeEventListener('deviceorientation', handler)
  }, [enabled])

  const requestPermission = useCallback(async () => {
    if (enabled) {
      setEnabled(false)
      setTilt({ x: 0, y: 0 })
      return
    }
    const DOE = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>
    }
    if (typeof DOE?.requestPermission === 'function') {
      try {
        const res = await DOE.requestPermission()
        if (res === 'granted') setEnabled(true)
      } catch {
        setEnabled(false)
      }
    } else if ('DeviceOrientationEvent' in window) {
      setEnabled(true)
    }
  }, [enabled])

  return { tilt, enabled, supported, requestPermission }
}
