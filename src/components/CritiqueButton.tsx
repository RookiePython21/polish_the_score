import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"

interface CritiqueButtonProps {
  label?: string
  size?: "default" | "sm" | "lg"
  variant?: "default" | "outline"
  className?: string
}

// Every critique CTA on the site routes to the intake form.
export function CritiqueButton({
  label = "Get Your Critique",
  size = "lg",
  variant = "default",
  className,
}: CritiqueButtonProps) {
  return (
    <Button asChild size={size} variant={variant} className={className}>
      <Link href="/get-started">
        {label}
        <ArrowRight aria-hidden />
      </Link>
    </Button>
  )
}
