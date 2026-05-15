import { useEffect, useState } from 'react'
import FingerprintJS from '@fingerprintjs/fingerprintjs'

const STORAGE_KEY = 'deviceId'

/**
 * Loads FingerprintJS once and exposes visitorId.
 * Persists the same id in localStorage for quick access across the app.
 */
export function useFingerprint() {
  const [visitorId, setVisitorId] = useState(() => localStorage.getItem(STORAGE_KEY) || null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const fp = await FingerprintJS.load()
        const result = await fp.get()
        if (cancelled) return
        const id = result.visitorId
        setVisitorId(id)
        localStorage.setItem(STORAGE_KEY, id)
      } catch (e) {
        if (!cancelled) setError(e)
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return { visitorId, loading, error }
}
