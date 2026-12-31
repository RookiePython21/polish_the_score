import Stripe from "stripe"

import { payment } from "@/content/site"
import { siteUrl } from "@/lib/site-url"

// Marks our sessions so the webhook ignores any other payments on the same Stripe account.
export const CHECKOUT_SOURCE = "polish-the-score"

/** Server only. Local dev prefers the test key so it can't create live charges. */
export function getStripe(): Stripe | null {
  const testKey = process.env.NODE_ENV === "development" ? process.env.STRIPE_TEST_SECRET_KEY : undefined
  const key = (testKey || process.env.STRIPE_SECRET_KEY)?.trim()
  return key ? new Stripe(key) : null
}

interface Order {
  serviceName: string
  name: string
  email: string
  team: string
}

/** Returns the Stripe-hosted checkout URL, or null if Stripe is unavailable (the form then offers Venmo). */
export async function createCheckoutUrl(order: Order): Promise<string | null> {
  const stripe = getStripe()
  if (!stripe) {
    console.error("Stripe checkout skipped: STRIPE_SECRET_KEY is not set")
    return null
  }

  const metadata = {
    source: CHECKOUT_SOURCE,
    service: order.serviceName,
    coach: order.name,
    team: order.team,
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: order.email,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: payment.amountCents,
            product_data: { name: order.serviceName },
          },
        },
      ],
      metadata,
      payment_intent_data: { metadata, description: `${order.serviceName} — ${order.team}` },
      integration_identifier: "polish_the_score_qmvtzkrw",
      success_url: new URL("/get-started/success", siteUrl()).href + "?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: new URL("/get-started/canceled", siteUrl()).href,
    })
    return session.url
  } catch (err) {
    console.error("Stripe checkout error", err instanceof Error ? err.message : "unknown")
    return null
  }
}
