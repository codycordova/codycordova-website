'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import GlassCard from '@/components/GlassCard'
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const SOUNDCLOUD_SRC =
  'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2308915667&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true'

const TAGS = [
  'TechHouse',
  'Rave',
  'ElectronicMusic',
  'Underground',
  'DanceMusic',
  'DJSet',
  'CODY',
] as const

const sectionProps = (reduce: boolean) => ({
  initial: reduce ? false : { opacity: 0, y: 24 },
  whileInView: reduce ? undefined : { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
})

export default function NaughtyDogPromo() {
  const reduce = useReducedMotion() === true

  return (
    <div className="container max-w-4xl">
      <motion.header
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 shadow-2xl mb-10 md:mb-12"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="relative aspect-video w-full bg-black">
          <Image
            src="/naughtydogpromo.webp"
            alt="Naughty Dog promotional artwork"
            fill
            priority
            unoptimized
            sizes="(max-width: 768px) 100vw, 896px"
            className="object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-[#ff5500]/10"
            aria-hidden
          />
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 p-6 md:p-10">
          <motion.p
            className="text-sm uppercase tracking-[0.35em] text-[#ffab70] mb-2"
            {...(reduce
              ? {}
              : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.15 } })}
          >
            New release
          </motion.p>
          <motion.h1
            className="font-serif text-4xl md:text-6xl text-white drop-shadow-lg"
            {...(reduce
              ? {}
              : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.25 } })}
          >
            Naughty Dog
          </motion.h1>
          <motion.p
            className="mt-2 text-lg text-white/90 font-serif"
            {...(reduce
              ? {}
              : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.35 } })}
          >
            Cody Cordova
          </motion.p>
        </div>
      </motion.header>

      <motion.div {...sectionProps(reduce)} className="my-8">
        <GlassCard>
          <CardHeader>
            <CardTitle className="text-2xl font-serif text-[#ff5500]">SoundCloud</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative w-full h-[300px] md:h-[360px]">
              <iframe
                title="Naughty Dog on SoundCloud"
                className="absolute top-0 left-0 w-full h-full rounded-lg"
                src={SOUNDCLOUD_SRC}
                allow="autoplay"
              />
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              <a
                href="https://soundcloud.com/codycordova"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/20 underline-offset-2 hover:text-foreground"
              >
                Cody Cordova
              </a>
              <span className="mx-2 opacity-50">·</span>
              <a
                href="https://soundcloud.com/codycordova/naughty-dog"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/20 underline-offset-2 hover:text-foreground"
              >
                Naughty Dog
              </a>
            </p>
          </CardContent>
        </GlassCard>
      </motion.div>

      <motion.div {...sectionProps(reduce)} className="my-8">
        <GlassCard>
          <CardHeader>
            <CardTitle className="text-2xl font-serif text-foreground">Streaming</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Apple Music
              </p>
              <div className="w-full max-w-[660px] overflow-hidden rounded-[10px] border border-white/10">
                <iframe
                  title="Naughty Dog on Apple Music"
                  allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
                  frameBorder={0}
                  height={175}
                  style={{
                    width: '100%',
                    maxWidth: '660px',
                    overflow: 'hidden',
                    borderRadius: '10px',
                  }}
                  sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
                  src="https://embed.music.apple.com/us/song/naughty-dog/6766776813"
                />
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Spotify
              </p>
              <div className="w-full overflow-hidden rounded-[12px] border border-white/10">
                <iframe
                  title="Naughty Dog on Spotify"
                  data-testid="embed-iframe"
                  style={{ borderRadius: '12px' }}
                  src="https://open.spotify.com/embed/track/6xcJ5g8xMGsYytOcxGGS3D?utm_source=generator&theme=0"
                  width="100%"
                  height={352}
                  frameBorder={0}
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                />
              </div>
            </div>
          </CardContent>
        </GlassCard>
      </motion.div>

      <motion.div {...sectionProps(reduce)} className="my-8">
        <GlassCard>
          <CardContent className="pt-6 space-y-4 text-foreground text-lg leading-relaxed text-center">
            <p>
              &ldquo;Naughty Dog&rdquo; is a high-energy tech house ride built for the dancefloor.
            </p>
            <p>
              Bouncy grooves, playful textures, and a mischievous mid-section twist things into a
              clowny, unpredictable moment—before unleashing a full rave-ready finale.
            </p>
            <p>
              This one&rsquo;s for late nights, sweaty rooms, and losing yourself in the rhythm.
            </p>
          </CardContent>
        </GlassCard>
      </motion.div>

      <motion.div {...sectionProps(reduce)} className="my-8">
        <GlassCard>
          <CardContent className="pt-6">
            <div className="flex flex-wrap justify-center gap-2">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className={cn(
                    'inline-flex items-center rounded-full border border-[#ff5500]/35 bg-[#ff5500]/10',
                    'px-3 py-1.5 text-sm text-[#ffcca8] transition-colors',
                    'hover:border-[#ff5500]/60 hover:bg-[#ff5500]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5500]'
                  )}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </CardContent>
        </GlassCard>
      </motion.div>

      <motion.div {...sectionProps(reduce)} className="my-8 mb-16">
        <GlassCard>
          <CardContent className="pt-6 text-center text-muted-foreground space-y-1">
            <p>Artist: Cody Cordova</p>
            <p>Release date: April 24, 2026</p>
            <p className="text-sm pt-2">© CODY CORDOVA LLC</p>
          </CardContent>
        </GlassCard>
      </motion.div>
    </div>
  )
}
