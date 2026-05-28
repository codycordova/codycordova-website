import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import PageShell from '@/components/layout/PageShell'
import PageTitle from '@/components/layout/PageTitle'
import { Section, Panel } from '@/components/layout/Section'
import { Instagram } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Cody Cordova - CODY CORDOVA',
  description: 'Who is Cody Cordova And what does he do?',
  openGraph: {
    title: 'About Cody Cordova',
    description: 'Who is Cody Cordova And what does he do?',
    images: [
      'http://www.codycordova.com/uploads/9/7/2/8/97282376/cody-headshot_orig.jpg',
    ],
    url: 'http://www.codycordova.com/about.html',
  },
}

function TeamCard({
  name,
  role,
  imageSrc,
  imageAlt,
  href,
}: {
  name: string
  role: string
  imageSrc: string
  imageAlt: string
  href: string
}) {
  return (
    <Panel className="group p-0 overflow-hidden">
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
            <Instagram className="h-8 w-8 text-white opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
        </div>
        <div className="border-t border-white/10 p-5">
          <p className="font-display text-lg uppercase tracking-wide text-foreground">
            {name}
          </p>
          <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
            {role}
          </p>
        </div>
      </Link>
    </Panel>
  )
}

export default function About() {
  return (
    <PageShell>
      <PageTitle subtitle="Music Producer/DJ · Tech House · Los Angeles">
        About Cody Cordova
      </PageTitle>

      <Section title="Team" subtitle="Meet the people behind the brand">
        <div className="grid grid-cols-1 gap-px bg-white/10 md:grid-cols-2">
          <TeamCard
            name="Cody Cordova"
            role="Artist"
            imageSrc="/images/cody-headshot_orig.jpg"
            imageAlt="Cody Cordova"
            href="https://www.instagram.com/realcodycordova/"
          />
          <TeamCard
            name="Ezzy Guerra"
            role="Manager"
            imageSrc="/photos/ezzy-guerra-mgmt.jpg"
            imageAlt="Ezzy Guerra"
            href="https://www.instagram.com/lilwodii/"
          />
        </div>
      </Section>

      <Section title="Story">
        <Panel>
          <div className="mx-auto max-w-3xl space-y-5 text-sm leading-relaxed text-foreground/90 md:text-base">
            <p>
              30 years young, Cody is a seasoned Music Producer and DJ with over 15 years of experience. From mastering violin in the Sacramento Youth Symphony to earning 10 gold medals in Wushu, Cody&apos;s journey blends passion, discipline, and creativity. He lives by non-violence and honesty, valuing positive energy in life and music.
            </p>
            <p>
              With a worldview enriched by global travels, Cody&apos;s music reflects cultural lessons and personal growth. He&apos;s not only performing at underground raves but also innovating with tech—his latest project, CODY coin on the Stellar Network, lets fans engage by buying tickets, merch, or earning currency in future games.
            </p>
            <p>
              Reach out to Cody on social media; he&apos;s all about connecting with those who support his vision.
            </p>
            <p className="border-t border-white/10 pt-5 text-sm">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                Business inquiries
              </span>
              <br />
              <a
                href="mailto:business@codycordova.com"
                className="cc-link-inline mt-2 inline-block"
              >
                business@codycordova.com
              </a>
            </p>
          </div>
        </Panel>
      </Section>

      <Section bleed>
        <div className="relative aspect-video w-full overflow-hidden">
          <Image
            src="/images/a54a8115-edit_orig.jpg"
            alt="Cody Cordova DJing at Fever Los Angeles"
            fill
            sizes="100vw"
            className="object-cover grayscale"
          />
          <p className="absolute bottom-4 left-5 text-xs uppercase tracking-wider text-white/70">
            DJ&apos;ing at Fever Los Angeles
          </p>
        </div>
      </Section>

      <Section title="Music">
        <Panel className="p-0 overflow-hidden">
          <div className="cc-embed-wrap relative" style={{ paddingBottom: '56.25%' }}>
            <iframe
              className="absolute inset-0 h-full w-full"
              title="Cody Cordova SoundCloud"
              src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/users/11924691&color=%23ffffff&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false"
              allow="autoplay"
            />
          </div>
        </Panel>
      </Section>

      <Section>
        <Panel className="flex flex-col items-center gap-4 text-center md:flex-row md:text-left">
          <div className="relative h-14 w-40 shrink-0 md:h-16 md:w-48">
            <Image
              src="/images/Cody 2020 black fill png.png"
              alt="Cody Cordova official logo"
              fill
              sizes="192px"
              className="object-contain invert"
            />
          </div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">
            The official logo of CODYCORDOVA.
          </p>
        </Panel>
      </Section>
    </PageShell>
  )
}
