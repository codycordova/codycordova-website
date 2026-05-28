/**
 * Central place for non-secret defaults and public IDs.
 * API keys and passwords stay in environment variables only.
 */

/** Absolute site origin for Open Graph, canonical links, and metadata. */
export const siteUrls = {
  canonicalOrigin: (
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.codycordova.com'
  ).replace(/\/$/, ''),
} as const

/** IDs and script URLs exposed in HTML (not secrets). */
export const analyticsPublic = {
  googleMeasurementId:
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? 'UA-89295017-1',
  umamiScriptUrl:
    process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL ??
    'https://analytics.us.umami.is/script.js',
  umamiWebsiteId:
    process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ??
    '35011b7e-ed42-47dc-9bff-a3de8a6b01c2',
} as const

/**
 * Dev-only client ingest for local debugging tools.
 * Production builds never send to this endpoint (see isClientDebugIngestEnabled).
 */
export const clientDebug = {
  defaultIngestUrl:
    process.env.NEXT_PUBLIC_DEBUG_INGEST_URL ??
    'http://127.0.0.1:7242/ingest/7fe0117d-e5c9-4f81-92bf-4a870be88263',
} as const

export function isClientDebugIngestEnabled(): boolean {
  if (process.env.NODE_ENV === 'production') return false
  if (process.env.NEXT_PUBLIC_DEBUG_CLIENT_LOG === '0') return false
  return true
}

/** Use only from Route Handlers or Server Actions. */
export function getTransactionalEmailAddresses() {
  const notify =
    process.env.NOTIFICATION_EMAIL?.trim() || 'codycordova96@gmail.com'
  return {
    contactFrom:
      process.env.RESEND_CONTACT_FROM?.trim() ||
      'Contact Form <noreply@codycordova.com>',
    bookingFrom:
      process.env.RESEND_BOOKING_FROM?.trim() ||
      'Booking Form <noreply@codycordova.com>',
    notifyTo: [notify],
  }
}
