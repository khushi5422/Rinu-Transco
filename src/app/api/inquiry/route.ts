import { NextResponse } from 'next/server'

import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {

  try {

    const body = await req.json()

    const {
      name,
      company,
      phone,
      email,
      product,
      message,
    } = body

    // SEND EMAIL

    await resend.emails.send({

      from: 'Rinu Transco <onboarding@resend.dev>',

      to: ['rinutransco@gmail.com'],

      subject: `New Website Inquiry From ${name}`,

      html: `

      <h2>New Inquiry Received</h2>

      <p><strong>Name:</strong> ${name}</p>

      <p><strong>Company:</strong> ${company}</p>

      <p><strong>Phone:</strong> ${phone}</p>

      <p><strong>Email:</strong> ${email}</p>

      <p><strong>Product:</strong> ${product}</p>

      <p><strong>Message:</strong><br/> ${message}</p>

      `,
    })

    return NextResponse.json({
      success: true,
    })

  } catch (error) {

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    )

  }

}