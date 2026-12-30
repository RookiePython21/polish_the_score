import { Check } from "lucide-react"

import { CritiqueButton } from "@/components/CritiqueButton"
import { SectionHeading } from "@/components/SectionHeading"
import { services } from "@/content/site"
import { cn } from "@/lib/utils"

export function ServiceTiers() {
  return (
    <section id="services" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading eyebrow="Services" lines={["Polish every", "detail."]} />

        <div className="mt-14 grid gap-6">
          {services.map((tier) => {
            return (
              <article
                key={tier.slug}
                id={tier.slug}
                className="flex scroll-mt-24 flex-col rounded-xl border border-brand bg-panel p-7 shadow-[0_0_60px_-18px_var(--brand)] sm:p-10"
              >
                <h3 className="text-3xl uppercase tracking-wide text-foil">{tier.name}</h3>
                <p className="mt-2 font-display text-lg uppercase tracking-wide text-foreground/90">{tier.tagline}</p>
                <div className="mt-4 space-y-2 text-muted-foreground">
                  {tier.description.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <div className="foil-divider my-6 opacity-40" />

                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-light">Includes</p>
                <ul className={cn("mt-4 grid gap-2.5", tier.includes.length > 8 && "sm:grid-cols-2")}>
                  {tier.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 rounded-md border border-border bg-stage/60 p-4 text-sm text-muted-foreground">
                  <span className="font-semibold uppercase tracking-wider text-brand-light">Ideal for: </span>
                  {tier.idealFor}
                </p>

                <CritiqueButton
                  label={tier.cta}
                  size="default"
                  className="mt-6 w-full"
                />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
