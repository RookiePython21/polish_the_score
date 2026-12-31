import { CreditCard } from "lucide-react"

import { Button } from "@/components/ui/button"
import { payment } from "@/content/site"

/** Stripe checkout button with Venmo as the backup. Without a checkout URL, only Venmo is shown. */
export function PaymentOptions({ checkoutUrl }: { checkoutUrl: string | null }) {
  const venmo = (
    <a
      href={payment.venmoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whitespace-nowrap text-brand-light underline underline-offset-4"
    >
      {payment.venmo}
    </a>
  )

  if (!checkoutUrl) {
    return (
      <p className="mt-6 text-xl">
        Venmo {payment.amount} to {venmo}
      </p>
    )
  }

  return (
    <>
      <Button asChild size="lg" className="mt-6">
        <a href={checkoutUrl}>
          <CreditCard aria-hidden /> Pay {payment.amount}
        </a>
      </Button>
      <p className="mt-4 text-sm text-muted-foreground">Prefer Venmo? Send {payment.amount} to {venmo}</p>
    </>
  )
}
