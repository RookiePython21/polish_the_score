"use client"

import { useSyncExternalStore } from "react"

import { PaymentOptions } from "@/components/PaymentOptions"
import { readCheckoutUrl } from "@/lib/checkout-storage"

const subscribe = () => () => {}

export function ResumePayment() {
  const checkoutUrl = useSyncExternalStore(subscribe, readCheckoutUrl, () => null)
  return <PaymentOptions checkoutUrl={checkoutUrl} />
}
