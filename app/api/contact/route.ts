import { NextRequest, NextResponse } from 'next/server'
import { sendTransactionalPlaintext } from '@/lib/email/send-transactional'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not set')
      return NextResponse.json(
        {
          error:
            'Email service is not configured. Please contact the site administrator.',
        },
        { status: 500 }
      )
    }

    const emailContent = `
New Contact Form Submission

Name: ${name}
Email: ${email}

Message:
${message}

---
This message was sent from the contact form on codycordova.com
    `.trim()

    const result = await sendTransactionalPlaintext({
      kind: 'contact',
      replyTo: email,
      subject: 'New Contact Form Submission',
      text: emailContent,
    })

    if (!result.ok) {
      console.error('Contact email send failed:', result.message)
      return NextResponse.json({ error: result.message }, { status: 500 })
    }

    return NextResponse.json(
      { success: true, message: 'Your message has been sent!' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing contact form:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again.' },
      { status: 500 }
    )
  }
}
