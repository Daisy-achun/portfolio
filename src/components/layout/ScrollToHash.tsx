import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Smooth-scroll to #hash when navigating between home sections. */
export function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    const id = hash.replace('#', '')
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 40)
    return () => window.clearTimeout(t)
  }, [pathname, hash])

  return null
}
