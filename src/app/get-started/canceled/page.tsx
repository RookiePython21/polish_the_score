import type { Metadata } from "next"

import { ResumePayment } from "@/components/ResumePayment"
import { contact } from "@/content/site"

export const metadata: Metadata = { title: "Payment Not Finished", robots: { index: false } }

export default function PaymentCanceledPage() {
  return (
    <section className="spotlight px-4 py-16 md:py-24">
      <div className="scorecard mx-auto flex max-w-2xl flex-col items-center p-10 text-center">
        <h1 className="text-3xl uppercase text-foil">Your payment isn&apos;t finished</h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          We have your request, and you haven&apos;t been charged. Finish your payment to finalize your order.
        </p>
        <ResumePayment />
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
