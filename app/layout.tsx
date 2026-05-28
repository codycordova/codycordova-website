import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Analytics from '@/components/Analytics'
import DebugClientLogger from '@/components/DebugClientLogger'
import SceneRoot from '@/components/SceneRoot'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CODY CORDOVA - Cody Cordova Tech House',
  description: 'The home page of Cody Cordova\'s website.',
  keywords: 'Cody Cordova, codycordova, realcodycordova, #codycordova, tech house, house music, los angeles, wrhauz, underground tech house, deep house, techno, minimal techno, bass house, bassline, EDM, insomniac, insomniac tv, no pants party, DJ, music producer, art',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        <SceneRoot />
        <DebugClientLogger />
        <Header />
        <main className="relative z-10">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}

