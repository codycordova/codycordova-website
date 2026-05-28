import type { Metadata } from 'next'
import NaughtyDogPromo from './_components/NaughtyDogPromo'

export const metadata: Metadata = {
  title: 'Naughty Dog - CODY CORDOVA',
  description:
    'Naughty Dog by Cody Cordova — high-energy tech house for the dancefloor. Out April 24, 2026.',
  openGraph: {
    title: 'Naughty Dog - Cody Cordova',
    description:
      'High-energy tech house with bouncy grooves and a rave-ready finale. New single by Cody Cordova.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Naughty Dog - Cody Cordova',
    description: 'New tech house single — listen on SoundCloud.',
  },
}

export default function NaughtyDogPage() {
  return (
    <div className="wsite-content">
      <NaughtyDogPromo />
    </div>
  )
}
