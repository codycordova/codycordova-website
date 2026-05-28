'use client'

import { useState } from 'react'
import PageShell from '@/components/layout/PageShell'
import PageTitle from '@/components/layout/PageTitle'
import { Section, Panel } from '@/components/layout/Section'
import { CheckCircle2, Mail } from 'lucide-react'

const inputClass =
  'w-full border border-white/20 bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-white focus:outline-none focus:ring-0'

const labelClass = 'cc-form-label block'

export default function ContactMe() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleContactFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const contactApiJson = (await response.json()) as { error?: string }

      if (response.ok) {
        setSubmitted(true)
        setTimeout(() => {
          setSubmitted(false)
          setFormData({ name: '', email: '', message: '' })
        }, 5000)
      } else {
        alert(
          contactApiJson.error ||
            'Failed to send message. Please try again.'
        )
      }
    } catch (err) {
      console.error('Error submitting contact form:', err)
      alert('Failed to send message. Please try again.')
    }
  }

  return (
    <PageShell>
      <PageTitle subtitle="Questions, collabs, or just saying hello.">
        Contact
      </PageTitle>

      <div className="grid grid-cols-1 gap-px bg-white/10 lg:grid-cols-2">
        <Section className="py-0 lg:py-0">
          <Panel className="h-full border-0 lg:border-r lg:border-white/10">
            <div className="mb-6 flex items-center gap-2">
              <Mail className="h-5 w-5 text-foreground" />
              <h2 className="cc-section-title text-xl">Message</h2>
            </div>

            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-foreground" />
                <p className="text-foreground">
                  Thank you for your message! We&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactFormSubmit} className="space-y-6">
                <p className="text-xs text-muted-foreground">
                  <span className="text-foreground">*</span> Required
                </p>

                <div className="space-y-2">
                  <label className={labelClass}>
                    Name <span className="text-foreground">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className={inputClass}
                    placeholder="Your full name"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className={labelClass}>
                    Email <span className="text-foreground">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className={inputClass}
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className={labelClass}>
                    Message <span className="text-foreground">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    className={inputClass}
                    placeholder="Your message…"
                  />
                </div>

                <button type="submit" className="cc-btn-primary w-full">
                  Send message
                </button>
              </form>
            )}
          </Panel>
        </Section>

        <Section className="py-0 lg:py-0">
          <Panel className="h-full border-0">
            <h2 className="cc-section-title mb-2 text-xl">Newsletter</h2>
            <p className="mb-8 text-sm text-muted-foreground">
              Subscribe to stay in touch (coming soon).
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                alert('Newsletter subscription will be implemented')
              }}
              className="space-y-6"
            >
              <p className="text-xs text-muted-foreground">
                <span className="text-foreground">*</span> Required
              </p>

              <div className="space-y-2">
                <label htmlFor="newsletter-email" className={labelClass}>
                  Email <span className="text-foreground">*</span>
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  className={inputClass}
                  placeholder="your.email@example.com"
                />
              </div>

              <button type="submit" className="cc-btn-secondary w-full">
                Subscribe
              </button>
            </form>
          </Panel>
        </Section>
      </div>
    </PageShell>
  )
}
