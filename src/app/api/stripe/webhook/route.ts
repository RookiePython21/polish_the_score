import { NextResponse } from "next/server"
import { Resend } from "resend"
import type Stripe from "stripe"

import { CHECKOUT_SOURCE, getStripe } from "@/lib/stripe"

export async function POST(request: Request) {
  const stripe = getStripe()
  const { STRIPE_WEBHOOK_SECRET, RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env
  if (!stripe || !STRIPE_WEBHOOK_SECRET || !RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error("Stripe webhook is missing environment variables")
    return NextResponse.json({ error: "not_configured" }, { status: 503 })
  }

  // The signature covers the exact bytes Stripe sent, so read the raw text rather than JSON.
  const body = await request.text()
  let event: Stripe.Event
  try {
    event = await stripe.webhooks.constructEventAsync(
      body,
      request.headers.get("stripe-signature") ?? "",
      STRIPE_WEBHOOK_SECRET.trim()
    )
  } catch {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 })
  }

  if (
    event.type !== "checkout.session.completed" &&
    event.type !== "checkout.session.async_payment_succeeded" &&
    event.type !== "checkout.session.async_payment_failed"
  ) {
    return NextResponse.json({ received: true })
  }

  const session = event.data.object
  if (session.metadata?.source !== CHECKOUT_SOURCE) return NextResponse.json({ received: true })

  const failed = event.type === "checkout.session.async_payment_failed"
  // Bank-style payments complete checkout before the money clears; a later event reports the outcome.
  if (!failed && session.payment_status === "unpaid") return NextResponse.json({ received: true })

  const { service = "", coach = "", team = "" } = session.metadata
  const email = session.customer_details?.email ?? session.customer_email ?? ""
  const amount = ((session.amount_total ?? 0) / 100).toLocaleString("en-US", {
    style: "currency",
    currency: session.currency ?? "usd",
  })

  const resend = new Resend(RESEND_API_KEY)
  const { error } = await resend.emails.send(
    {
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      ...(email && { replyTo: email }),
      subject: `${failed ? "PAYMENT FAILED" : "PAID"}: ${service} — ${team}`,
      text: [
        failed ? `The ${amount} payment did not go through.` : `${amount} was paid by Stripe.`,
        "",
        `Coach: ${coach}`,
        `Email: ${email}`,
        `Studio / Team: ${team}`,
        `Service: ${service}`,
        "",
        "Their video and details are in the earlier critique request email.",
      ].join("\n"),
    },
    // Stripe can deliver an event more than once; this keeps it to one email.
    { idempotencyKey: `stripe-${failed ? "failed" : "paid"}/${session.id}` }
  )

  if (error) {
    console.error("Resend error", error)
    // A non-2xx response makes Stripe retry later.
    return NextResponse.json({ error: "send_failed" }, { status: 500 })
  }

  return NextResponse.json({ received: true })
}
