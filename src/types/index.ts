export type ServiceSlug = "full-routine-polish"

export interface ServiceTier {
  slug: ServiceSlug
  name: string
  tagline: string
  description: string[]
  includes: string[]
  idealFor: string
  cta: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface TitledItem {
  title: string
  body: string
}

export interface Step {
  title: string
  body: string[]
}

export interface IntakeFormValues {
  service: ServiceSlug
  name: string
  email: string
  team: string
  phone?: string
  division?: string
  competitionDate?: string
  videoUrl?: string
  uploadedVideoUrl?: string
  notes?: string
}
