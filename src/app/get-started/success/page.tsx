import type { Metadata } from "next"
import { Trophy } from "lucide-react"

import { contact } from "@/content/site"
import { CHECKOUT_SOURCE, getStripe } from "@/lib/stripe"

export const metadata: Metadata = { title: "Order Received", robots: { index: false } }

async function isPaid(sessionId: unknown): Promise<boolean> {
  if (typeof sessionId !== "string" || !sessionId.startsWith("cs_")) return false
  try {
    const session = await getStripe()?.checkout.sessions.retrieve(sessionId)
    return session?.metadata?.source === CHECKOUT_SOURCE && session.payment_status === "paid"
  } catch {
    return false
  }
}

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const paid = await isPaid((await searchParams).session_id)

  return (
    <section className="spotlight px-4 py-16 md:py-24">
      <div className="scorecard mx-auto flex max-w-2xl flex-col items-center p-10 text-center">
        <Trophy className="size-12 text-brand-light" aria-hidden />
        <h1 className="mt-5 text-3xl uppercase text-foil">{paid ? "You're all set" : "Thanks for your order"}</h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          {paid
            ? "We've got your payment and your request. We'll reply by email with next steps."
            : "We've got your request. We'll reply by email once your payment is confirmed."}
        </p>
        <p className="mt-6 text-sm text-muted-foreground">
          Questions?{" "}
          <a href={`mailto:${contact.email}`} className="text-brand-light underline underline-offset-4">
            {contact.email}
          </a>
        </p>
      </div>
    </section>
  )
}
