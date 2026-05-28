'use client'

import { useEffect } from 'react'
import {
  clientDebug,
  isClientDebugIngestEnabled,
} from '@/lib/site-config'

/**
 * Optional dev-only client logger (localhost ingest). Disabled in production.
 * Set NEXT_PUBLIC_DEBUG_CLIENT_LOG=0 to turn off in development.
 */
export default function DebugClientLogger() {
  useEffect(() => {
    if (!isClientDebugIngestEnabled()) return

    const endpoint = clientDebug.defaultIngestUrl

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: 'debug-session',
        message: 'Client logger mounted',
        data: { userAgent: navigator.userAgent },
        timestamp: Date.now(),
      }),
    }).catch(() => {})

    const handleError = (event: ErrorEvent) => {
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: 'debug-session',
          message: 'Window error captured',
          data: {
            message: event.message,
            source: event.filename,
            lineno: event.lineno,
            colno: event.colno,
          },
          timestamp: Date.now(),
        }),
      }).catch(() => {})
    }

    const handleRejection = (event: PromiseRejectionEvent) => {
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: 'debug-session',
          message: 'Unhandled rejection captured',
          data: { reason: String(event.reason) },
          timestamp: Date.now(),
        }),
      }).catch(() => {})
    }

    const handleDOMContentLoaded = () => {
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: 'debug-session',
          message: 'DOMContentLoaded fired',
          data: { readyState: document.readyState },
          timestamp: Date.now(),
        }),
      }).catch(() => {})
    }

    window.addEventListener('error', handleError)
    window.addEventListener('unhandledrejection', handleRejection)
    document.addEventListener('DOMContentLoaded', handleDOMContentLoaded)

    return () => {
      window.removeEventListener('error', handleError)
      window.removeEventListener('unhandledrejection', handleRejection)
      document.removeEventListener('DOMContentLoaded', handleDOMContentLoaded)
    }
  }, [])

  return null
}
