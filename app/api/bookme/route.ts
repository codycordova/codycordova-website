import { NextRequest, NextResponse } from 'next/server'
import { sendTransactionalPlaintext } from '@/lib/email/send-transactional'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      eventType,
      date,
      hours,
      name,
      email,
      phone,
      location,
      outsideLA,
      payingForTravel,
      comments,
    } = body

    if (!eventType || !date || !hours || !name || !email || !phone || !location) {
      return NextResponse.json(
        { error: 'All required fields must be filled' },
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
New Booking Request

Event Details:
- Event Type: ${eventType}
- Date: ${date}
- Hours: ${hours}
- Location: ${location}
- Outside Los Angeles: ${outsideLA || 'Not specified'}
${outsideLA === 'Yes' ? `- Paying for Travel: ${payingForTravel || 'Not specified'}` : ''}

Contact Information:
- Name: ${name}
- Email: ${email}
- Phone: ${phone}

${comments ? `Comments:\n${comments}` : 'No additional comments.'}

---
This booking request was sent from the Book Me form on codycordova.com
    `.trim()

    const result = await sendTransactionalPlaintext({
      kind: 'booking',
      replyTo: email,
      subject: 'New Booking Request',
      text: emailContent,
    })

    if (!result.ok) {
      console.error('Booking email send failed:', result.message)
      return NextResponse.json({ error: result.message }, { status: 500 })
    }

    return NextResponse.json(
      { success: true, message: 'Your booking request has been sent!' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing booking request:', error)
    return NextResponse.json(
      { error: 'Failed to send booking request. Please try again.' },
      { status: 500 }
    )
  }
}
