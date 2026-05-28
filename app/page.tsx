import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Hero from '@/components/layout/Hero'
import { Section, Panel } from '@/components/layout/Section'
import HomeHeroTitle from '@/components/HomeHeroTitle'
import { siteUrls } from '@/lib/site-config'
import { Facebook, Twitter, Instagram, Linkedin, Music, ExternalLink } from 'lucide-react'

const ogOrigin = siteUrls.canonicalOrigin

export const metadata: Metadata = {
  title: 'CODY CORDOVA - Cody Cordova Tech House',
  description: 'The home page of Cody Cordova\'s website.',
  openGraph: {
    title: 'Cody Cordova Tech House',
    description: 'The home page of Cody Cordova\'s website.',
    images: [
      `${ogOrigin}/uploads/9/7/2/8/97282376/e92ccff6-f14a-4f76-a0c3-c208b89ef2ba_orig.jpg`,
      `${ogOrigin}/uploads/9/7/2/8/97282376/68e5300d-8985-4f36-b8e7-1ef0eb94904b_orig.jpg`,
    ],
    url: `${ogOrigin}/`,
  },
}

const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/CODYCORDOVAmusic',
    icon: Facebook,
  },
  {
    name: 'Twitter',
    href: 'http://twitter.com/realcodycordova',
    icon: Twitter,
  },
  {
    name: 'Instagram',
    href: 'http://instagram.com/realcodycordova',
    icon: Instagram,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/cody-cordova-499642b6/',
    icon: Linkedin,
  },
]

export default function Home() {
  return (
    <>
      <Hero
        imageSrc="/images/cody-header.jpg"
        imageAlt="Cody Cordova — Tech House DJ and producer"
        badge="LA Underground · Since 2015"
      >
        <HomeHeroTitle className="cc-hero-title">
          UR BABY MAMA&apos;S FAVORITE DJ
        </HomeHeroTitle>
        <p className="cc-hero-subtitle">
          Tech House · Los Angeles · Underground
        </p>
        <div className="cc-hero-actions">
          <Link href="/bookme" className="cc-btn-primary">
            Book Me
          </Link>
          <Link href="/epk" className="cc-btn-secondary">
            EPK
          </Link>
        </div>
      </Hero>

      <div className="cc-page">
        <div className="container cc-container">
          <Section
            id="listen"
            title="Listen"
            subtitle="Sacramento raised me, Los Angeles made me."
          >
            <div className="grid gap-px bg-white/10 md:grid-cols-2">

              {/* LEFT — Latest release: Naughty Dog */}
              <Panel className="flex flex-col gap-6 border-0 md:border-r md:border-white/10">
                <div>
                  <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    Latest Release
                  </p>
                  <h3 className="font-display text-xl font-semibold uppercase tracking-tight text-foreground">
                    Naughty Dog
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">Cody Cordova · April 24, 2026</p>
                </div>

                {/* SoundCloud embed — keep orange (#ff5500) per brand */}
                <div className="cc-embed-wrap relative overflow-hidden" style={{ paddingBottom: '166px', minHeight: '166px' }}>
                  <iframe
                    title="Naughty Dog on SoundCloud"
                    className="absolute inset-0 h-full w-full"
                    src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2308915667&color=%23ff5500&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false"
                    allow="autoplay"
                  />
                </div>

                {/* Streaming platform links */}
                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    Stream on
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      {
                        label: 'Spotify',
                        href: 'https://open.spotify.com/track/6xcJ5g8xMGsYytOcxGGS3D',
                      },
                      {
                        label: 'Apple Music',
                        href: 'https://music.apple.com/us/album/naughty-dog-single/6766776812',
                      },
                      {
                        label: 'Beatport',
                        href: 'https://www.beatport.com/release/naughty-dog/6894065',
                      },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-foreground/80 transition-colors hover:border-white hover:text-foreground"
                      >
                        <ExternalLink className="h-3 w-3" />
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>

                <Link
                  href="/songs/naughtydog"
                  className="cc-link-inline text-xs uppercase tracking-wider"
                >
                  Full release page →
                </Link>
              </Panel>

              {/* RIGHT — SoundCloud feed (experimental / WIPs) */}
              <Panel className="flex flex-col gap-4 border-0">
                <div>
                  <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    SoundCloud
                  </p>
                  <h3 className="font-display text-xl font-semibold uppercase tracking-tight text-foreground">
                    Uploads &amp; Experiments
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Mixes, WIPs, and unreleased ideas
                  </p>
                </div>

                <div className="cc-embed-wrap relative" style={{ paddingBottom: '450px', minHeight: '450px' }}>
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    title="Cody Cordova on SoundCloud"
                    src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/users/11924691&color=%23ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&visual=false"
                    allow="autoplay"
                  />
                </div>

                <a
                  href="https://soundcloud.com/codycordova"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cc-link-inline inline-flex items-center gap-1.5 text-xs uppercase tracking-wider"
                >
                  <Music className="h-3 w-3" />
                  Follow on SoundCloud
                </a>
              </Panel>

            </div>
          </Section>

          <Section id="about" title="About">
            <Panel>
              <div className="mx-auto max-w-3xl space-y-5 text-center text-sm leading-relaxed text-foreground/90 md:text-base md:leading-relaxed">
                <p>
                  From martial arts champion to concert violinist turned Music Artist sensation, Cody Cordova lives for electrifying performances. A violinist from age 6, Cody&apos;s musical evolution led him to EDM, with a special love for Dubstep. The underground Tech House scene of Los Angeles showed him the power of rhythm on the dance floor.
                </p>
                <p>
                  A master at crafting grooves that keep the dance floor alive, Cody channels the pure ecstasy of music into every set. As a Music Producer/DJ, he brings a unique cultural flair that embodies the pulse of LA&apos;s nightlife.
                </p>
                <p className="font-medium text-foreground">
                  Experience the connection—lose yourself in Cody Cordova&apos;s beat.
                </p>
                <Link
                  href="/about"
                  className="cc-btn-secondary mt-4 inline-flex"
                >
                  Full story
                </Link>
              </div>
            </Panel>
          </Section>

          <Section id="photos" title="Press" subtitle="Headshots & live moments">
            <div className="cc-photo-grid">
              <div className="cc-photo-grid-item cc-photo-grid-item-tall">
                <Image
                  src="/images/e92ccff6-f14a-4f76-a0c3-c208b89ef2ba_orig.jpg"
                  alt="Cody Cordova headshot"
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover grayscale transition-all duration-500 hover:grayscale-0"
                />
              </div>
              <div className="cc-photo-grid-item cc-photo-grid-item-sm">
                <Image
                  src="/images/68e5300d-8985-4f36-b8e7-1ef0eb94904b_orig.jpg"
                  alt="Cody Cordova"
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover grayscale transition-all duration-500 hover:grayscale-0"
                />
              </div>
              <div className="cc-photo-grid-item cc-photo-grid-item-sm">
                <Image
                  src="/images/a4edd375-22fb-49fd-8ef3-1f5faeeb3c25_orig.jpg"
                  alt="Cody Cordova portrait"
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover grayscale transition-all duration-500 hover:grayscale-0"
                />
              </div>
            </div>
          </Section>

          <Section bleed>
            <div className="relative aspect-[21/9] w-full overflow-hidden">
              <Image
                src="/images/edmmaniac_cody.jpg"
                alt="Cody Cordova performing for Insomniac TV"
                fill
                sizes="100vw"
                className="object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <p className="absolute bottom-6 left-5 right-5 text-xs uppercase tracking-wider text-white/70 md:left-8">
                Insomniac TV · EDM Maniac · #techhouse
              </p>
            </div>
          </Section>

          <Section>
            <div className="relative aspect-video w-full overflow-hidden border border-white/10">
              <Image
                src="/images/cc_perf_pic.JPG"
                alt="Cody Cordova performing in Los Angeles"
                fill
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="object-cover grayscale"
              />
            </div>
          </Section>

          <Section>
            <div className="cc-social-row">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </Section>
        </div>
      </div>
    </>
  )
}
