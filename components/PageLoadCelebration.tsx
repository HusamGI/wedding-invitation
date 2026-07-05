'use client'

import { useEffect } from 'react'
import { spawnConfetti } from '@/lib/confetti'

/**
 * Drop this anywhere in the tree — it fires confetti once when the page mounts.
 * Renders nothing visible.
 */
export default function PageLoadCelebration() {
  useEffect(() => {
    // Small delay so the page has painted before confetti flies
    const id = setTimeout(() => spawnConfetti(), 400)
    return () => clearTimeout(id)
  }, [])

  return null
}
