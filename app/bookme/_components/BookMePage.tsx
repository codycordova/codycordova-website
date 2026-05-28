'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import PageShell from '@/components/layout/PageShell'
import PageTitle from '@/components/layout/PageTitle'
import { Section, Panel } from '@/components/layout/Section'
import { CheckCircle2 } from 'lucide-react'
import {
  BOOK_ME_EVENT_TYPES,
  BOOK_ME_SUCCESS_MS,
  INITIAL_BOOK_ME_FORM,
  YES_NO_OPTIONS,
  type BookMeFormState,
} from '../booking-form-state'

type BookMeApiBody = {
  error?: string
  success?: boolean
  message?: string
}

function updateBookMeField<K extends keyof BookMeFormState>(
  prev: BookMeFormState,
  key: K,
  value: BookMeFormState[K]
): BookMeFormState {
  if (key === 'outsideLA' && value !== 'Yes') {
    return { ...prev, outsideLA: value as string, payingForTravel: '' }
  }
  return { ...prev, [key]: value }
}

const inputClass =
  'w-full border border-white/20 bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-white focus:outline-none focus:ring-0'

const labelClass = 'cc-form-label block'

export default function BookMePage() {
  const [bookMeForm, setBookMeForm] = useState<BookMeFormState>(
    INITIAL_BOOK_ME_FORM
  )
  const [showSuccess, setShowSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const successResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  )

  useEffect(() => {
    return () => {
      if (successResetTimerRef.current) {
        clearTimeout(successResetTimerRef.current)
      }
    }
  }, [])

  const handleBookMeFieldChange = <K extends keyof BookMeFormState>(
    key: K,
    value: BookMeFormState[K]
  ) => {
    setSubmitError(null)
    setBookMeForm((prev) => updateBookMeField(prev, key, value))
  }

  const handleBookMeSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/bookme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookMeForm),
      })

      let payload: BookMeApiBody = {}
      try {
        payload = (await response.json()) as BookMeApiBody
      } catch {
        payload = {}
      }

      if (!response.ok) {
        setSubmitError(
          payload.error ||
            'Failed to send booking request. Please try again.'
        )
        return
      }

      setShowSuccess(true)
      if (successResetTimerRef.current) {
        clearTimeout(successResetTimerRef.current)
      }
      successResetTimerRef.current = setTimeout(() => {
        setShowSuccess(false)
        setBookMeForm(INITIAL_BOOK_ME_FORM)
      }, BOOK_ME_SUCCESS_MS)
    } catch (err) {
      console.error('Book Me submit failed:', err)
      setSubmitError('Failed to send booking request. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <PageShell narrow>
      <PageTitle subtitle="Tell me about your event — I'll get back to you with a quote.">
        Book Cody Cordova
      </PageTitle>

      <Section>
        <div className="relative mb-10 aspect-video w-full overflow-hidden border border-white/10">
          <Image
            src="/images/codyru_orig.jpg"
            alt="Cody Cordova performing"
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-cover grayscale"
          />
        </div>

        <Panel>
          <h2 className="cc-section-title mb-2">Get a quote</h2>
          <p className="mb-8 text-sm text-muted-foreground">
            Fill out the form below and I&apos;ll get back to you as soon as
            possible.
          </p>

          {showSuccess ? (
            <div className="py-12 text-center">
              <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-foreground" />
              <p className="text-foreground">
                Thank you for your booking request! We&apos;ll get back to you
                as soon as possible.
              </p>
            </div>
          ) : (
            <form onSubmit={handleBookMeSubmit} className="space-y-8" noValidate>
              <p className="text-center text-xs text-muted-foreground">
                <span className="text-foreground">*</span> Required field
              </p>

              {submitError ? (
                <p className="text-center text-sm text-destructive" role="alert">
                  {submitError}
                </p>
              ) : null}

              <fieldset className="space-y-3">
                <legend className={labelClass}>
                  What kind of event are you throwing?{' '}
                  <span className="text-foreground">*</span>
                </legend>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {BOOK_ME_EVENT_TYPES.map((type, index) => (
                    <label
                      key={type}
                      htmlFor={`bookme-event-${index}`}
                      className="flex cursor-pointer items-center gap-3 border border-white/10 px-4 py-3 text-sm transition-colors hover:border-white/30"
                    >
                      <input
                        type="radio"
                        id={`bookme-event-${index}`}
                        name="eventType"
                        value={type}
                        checked={bookMeForm.eventType === type}
                        onChange={(e) =>
                          handleBookMeFieldChange('eventType', e.target.value)
                        }
                        required
                        className="h-4 w-4 accent-white"
                      />
                      {type}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="space-y-3">
                <legend className={labelClass}>
                  Is the event outside of Los Angeles?{' '}
                  <span className="text-foreground">*</span>
                </legend>
                <div className="flex gap-4">
                  {YES_NO_OPTIONS.map((option) => (
                    <label
                      key={option}
                      htmlFor={`bookme-outside-la-${option}`}
                      className="flex cursor-pointer items-center gap-2 text-sm"
                    >
                      <input
                        type="radio"
                        id={`bookme-outside-la-${option}`}
                        name="outsideLA"
                        value={option}
                        checked={bookMeForm.outsideLA === option}
                        onChange={(e) =>
                          handleBookMeFieldChange('outsideLA', e.target.value)
                        }
                        required
                        className="h-4 w-4 accent-white"
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </fieldset>

              {bookMeForm.outsideLA === 'Yes' ? (
                <fieldset className="space-y-3">
                  <legend className={labelClass}>
                    Are you paying for travel?{' '}
                    <span className="text-xs normal-case text-muted-foreground">
                      (ignore if local)
                    </span>
                  </legend>
                  <div className="flex gap-4">
                    {YES_NO_OPTIONS.map((option) => (
                      <label
                        key={option}
                        htmlFor={`bookme-travel-${option}`}
                        className="flex cursor-pointer items-center gap-2 text-sm"
                      >
                        <input
                          type="radio"
                          id={`bookme-travel-${option}`}
                          name="payingForTravel"
                          value={option}
                          checked={bookMeForm.payingForTravel === option}
                          onChange={(e) =>
                            handleBookMeFieldChange(
                              'payingForTravel',
                              e.target.value
                            )
                          }
                          className="h-4 w-4 accent-white"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ) : null}

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="bookme-date" className={labelClass}>
                    Date of event <span className="text-foreground">*</span>
                  </label>
                  <input
                    id="bookme-date"
                    type="text"
                    placeholder="MM/DD/YYYY"
                    value={bookMeForm.date}
                    onChange={(e) =>
                      handleBookMeFieldChange('date', e.target.value)
                    }
                    required
                    className={inputClass}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="bookme-hours" className={labelClass}>
                    Hours desired <span className="text-foreground">*</span>
                  </label>
                  <input
                    id="bookme-hours"
                    type="text"
                    placeholder="e.g. 4"
                    value={bookMeForm.hours}
                    onChange={(e) =>
                      handleBookMeFieldChange('hours', e.target.value)
                    }
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="bookme-name" className={labelClass}>
                  Name <span className="text-foreground">*</span>
                </label>
                <input
                  id="bookme-name"
                  type="text"
                  value={bookMeForm.name}
                  onChange={(e) =>
                    handleBookMeFieldChange('name', e.target.value)
                  }
                  required
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="bookme-email" className={labelClass}>
                  Email <span className="text-foreground">*</span>
                </label>
                <input
                  id="bookme-email"
                  type="email"
                  value={bookMeForm.email}
                  onChange={(e) =>
                    handleBookMeFieldChange('email', e.target.value)
                  }
                  required
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="bookme-phone" className={labelClass}>
                  Phone <span className="text-foreground">*</span>
                </label>
                <input
                  id="bookme-phone"
                  type="tel"
                  value={bookMeForm.phone}
                  onChange={(e) =>
                    handleBookMeFieldChange('phone', e.target.value)
                  }
                  required
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="bookme-location" className={labelClass}>
                  Event location <span className="text-foreground">*</span>
                </label>
                <input
                  id="bookme-location"
                  type="text"
                  value={bookMeForm.location}
                  onChange={(e) =>
                    handleBookMeFieldChange('location', e.target.value)
                  }
                  required
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="bookme-comments" className={labelClass}>
                  Comments
                </label>
                <textarea
                  id="bookme-comments"
                  rows={5}
                  value={bookMeForm.comments}
                  onChange={(e) =>
                    handleBookMeFieldChange('comments', e.target.value)
                  }
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="cc-btn-primary w-full disabled:opacity-50"
              >
                {isSubmitting ? 'Sending…' : 'Submit request'}
              </button>
            </form>
          )}
        </Panel>
      </Section>
    </PageShell>
  )
}
