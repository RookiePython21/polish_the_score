// Remembers the open checkout in this tab so the canceled page can offer to finish it.
const KEY = "pts-checkout-url"

export function saveCheckoutUrl(url: string) {
  try {
    sessionStorage.setItem(KEY, url)
  } catch {
    // storage blocked: the canceled page falls back to Venmo
  }
}

export function readCheckoutUrl(): string | null {
  try {
    const url = sessionStorage.getItem(KEY)
    return url?.startsWith("https://") ? url : null
  } catch {
    return null
  }
}
