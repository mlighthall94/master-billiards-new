import type { Attribution } from "@/lib/ad-attribution"

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

const rawAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim()
const rawAdsLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL?.trim()
const rawPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim()

// Only accept the exact ID formats so a bad env value can never reach an inline script.
export const GOOGLE_ADS_ID = rawAdsId && /^AW-\d+$/.test(rawAdsId) ? rawAdsId : undefined
export const GOOGLE_ADS_CONVERSION_LABEL = rawAdsLabel && /^[\w-]+$/.test(rawAdsLabel) ? rawAdsLabel : undefined
export const META_PIXEL_ID = rawPixelId && /^\d{5,20}$/.test(rawPixelId) ? rawPixelId : undefined

/** Makes sure window.gtag exists, and loads gtag.js if nothing else on the page has. */
export function ensureGtag(loaderId: string) {
  window.dataLayer = window.dataLayer || []
  if (!window.gtag) {
    window.gtag = function gtag() {
      // gtag.js requires the real `arguments` object, not a rest array
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments)
    }
  }

  const alreadyLoaded = document.querySelector('script[src*="googletagmanager.com/gtag/js"]')
  if (!alreadyLoaded) {
    const script = document.createElement("script")
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(loaderId)}`
    document.head.appendChild(script)
    window.gtag("js", new Date())
  }
}

interface LeadEvent {
  service: string
  attribution: Attribution
  /** Shared by every platform so conversions can be de-duplicated. */
  eventId: string
}

/** Fires once, after the quote request has been accepted by the server. */
export function trackLead({ service, attribution, eventId }: LeadEvent) {
  if (typeof window === "undefined") return

  // Google Ads conversion
  if (window.gtag && GOOGLE_ADS_ID && GOOGLE_ADS_CONVERSION_LABEL) {
    window.gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`,
      transaction_id: eventId,
    })
  }

  // GA4 lead event (no personal data is sent)
  if (window.gtag) {
    window.gtag("event", "generate_lead", {
      service,
      campaign: attribution.utm_campaign,
      source: attribution.utm_source,
      medium: attribution.utm_medium,
    })
  }

  // Meta Pixel
  if (window.fbq && META_PIXEL_ID) {
    window.fbq("track", "Lead", { content_name: service }, { eventID: eventId })
  }

  // Tag Manager / other listeners
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: "quote_request_submitted", service, ...attribution, event_id: eventId })
}
