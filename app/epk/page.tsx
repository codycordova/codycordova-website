'use client'

import Image from 'next/image'
import PageShell from '@/components/layout/PageShell'
import PageTitle from '@/components/layout/PageTitle'
import { Section, Panel } from '@/components/layout/Section'

export default function EPK() {
  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = '/images/cody-cordova-epk_orig.png'
    link.download = 'cody-cordova-epk.png'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <PageShell>
      <PageTitle subtitle="Press kit — click the image or use the button to download assets.">
        Electronic Press Kit
      </PageTitle>

      <Section>
        <Panel className="space-y-6 p-0 md:p-0 overflow-hidden">
          <div
            className="relative w-full cursor-pointer"
            style={{ minHeight: 'min(80vh, 900px)' }}
            onClick={handleDownload}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handleDownload()
              }
            }}
            role="button"
            tabIndex={0}
            aria-label="Click to download EPK assets"
          >
            <Image
              src="/images/cody-cordova-epk_orig.png"
              alt="Official EPK for Los Angeles Tech House artist Cody Cordova"
              fill
              sizes="100vw"
              className="object-contain p-4 md:p-8"
              priority
            />
          </div>
          <div className="flex flex-col items-center gap-4 border-t border-white/10 p-6 sm:flex-row sm:justify-between">
            <p className="text-center text-xs uppercase tracking-wider text-muted-foreground sm:text-left">
              Los Angeles · Tech House · Cody Cordova
            </p>
            <button
              type="button"
              onClick={handleDownload}
              className="cc-btn-primary"
            >
              Download EPK
            </button>
          </div>
        </Panel>
      </Section>
    </PageShell>
  )
}
