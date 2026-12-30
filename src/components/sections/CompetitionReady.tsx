import { Check } from "lucide-react"

import { CritiqueButton } from "@/components/CritiqueButton"
import { SectionHeading } from "@/components/SectionHeading"
import { competitionReady } from "@/content/site"

// The homepage's single offer. The full service list lives on /services.
export function CompetitionReady() {
  return (
    <section id="services" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading lines={competitionReady.heading} />
        <div className="mx-auto mt-6 max-w-2xl space-y-4 text-center text-lg">
          <p className="font-display text-xl uppercase tracking-wide text-foreground/90">{competitionReady.tagline}</p>
          <p className="text-muted-foreground">{competitionReady.description}</p>
        </div>

        <div className="mt-12 rounded-xl border border-brand bg-panel p-7 shadow-[0_0_60px_-18px_var(--brand)] sm:p-10">
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-light">What&apos;s Included</h3>
          <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {competitionReady.includes.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 rounded-md border border-border bg-stage/60 p-4 text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider text-brand-light">Ideal for: </span>
            {competitionReady.idealFor}
          </p>

          <div className="mt-8 text-center">
            <CritiqueButton label={competitionReady.cta} className="w-full sm:w-auto" />
          </div>
        </div>
      </div>
    </section>
  )
}
