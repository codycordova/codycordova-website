'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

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

  return (
    <footer className="wsite-footer relative z-10">
      <div className="container">
        <div className="flex flex-col items-center gap-8 border-t border-white/10 pt-12 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <div className="space-y-4">
            <div className="relative mx-auto h-10 w-36 md:mx-0 md:h-12 md:w-44">
              <Image
                src="/images/Cody 2020 black fill png.png"
                alt="Cody Cordova logo"
                fill
                sizes="176px"
                className="object-contain object-center invert md:object-left"
              />
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Tech House · Los Angeles
            </p>
          </div>

          <nav
            className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-wider"
            aria-label="Footer"
          >
            <Link
              href="/about"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              About
            </Link>
            <Link
              href="/epk"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              EPK
            </Link>
            <Link
              href="/bookme"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Book
            </Link>
            <Link
              href="/contactme"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Contact
            </Link>
            <Link
              href="/affiliates"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Affiliates
            </Link>
          </nav>
        </div>

        <div className="cc-social-row mt-10">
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

        <p
          className="mt-8 text-center text-[11px] uppercase tracking-wider text-muted-foreground"
          suppressHydrationWarning
        >
          &copy; {currentYear} Cody Cordova. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
