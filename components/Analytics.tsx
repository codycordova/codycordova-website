'use client'

import Script from 'next/script'
import { analyticsPublic } from '@/lib/site-config'

export default function Analytics() {
  const gaId = analyticsPublic.googleMeasurementId?.trim()
  const umamiUrl = analyticsPublic.umamiScriptUrl?.trim()
  const umamiId = analyticsPublic.umamiWebsiteId?.trim()

  return (
    <>
      {gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
            onError={() => {}}
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      ) : null}

      {umamiUrl && umamiId ? (
        <Script
          src={umamiUrl}
          data-website-id={umamiId}
          strategy="afterInteractive"
          onError={() => {}}
        />
      ) : null}
    </>
  )
}
