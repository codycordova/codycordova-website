import { Resend } from 'resend'
import { getTransactionalEmailAddresses } from '@/lib/site-config'

export type TransactionalKind = 'contact' | 'booking'

export async function sendTransactionalPlaintext(args: {
  kind: TransactionalKind
  replyTo: string
  subject: string
  text: string
}): Promise<{ ok: true } | { ok: false; message: string }> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return { ok: false, message: 'Email service is not configured.' }
  }

  const { contactFrom, bookingFrom, notifyTo } =
    getTransactionalEmailAddresses()
  const from = args.kind === 'contact' ? contactFrom : bookingFrom

  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from,
    to: notifyTo,
    replyTo: args.replyTo,
    subject: args.subject,
    text: args.text,
  })

  if (error) {
    return { ok: false, message: 'Failed to send message. Please try again.' }
  }

  return { ok: true }
}
