// Empty env vars (e.g. a blank NEXT_PUBLIC_SITE_URL on Vercel) must fall through, so use || not ??.
export function siteUrl(): URL {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`,
  ]
  for (const c of candidates) {
    if (!c?.trim()) continue
    try {
      return new URL(c.trim())
    } catch {
      // ignore malformed values and try the next candidate
    }
  }
  return new URL("http://localhost:3000")
}
