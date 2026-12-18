export interface Attribution {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
  gclid?: string
  gbraid?: string
  wbraid?: string
  fbclid?: string
  referrer?: string
  landing_path?: string
}

const STORAGE_KEY = "mb_attribution"
const TRACKED_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
] as const

function clean(value: string | null | undefined, max = 200) {
  return (value ?? "").trim().slice(0, max)
}

/**
 * Reads campaign parameters from the current URL and keeps them for the
 * browser session, so attribution survives in-page navigation and is still
 * available when the visitor submits the form.
 */
export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return {}

  const params = new URLSearchParams(window.location.search)
  const fromUrl: Attribution = {}
  for (const key of TRACKED_PARAMS) {
    const value = clean(params.get(key))
    if (value) fromUrl[key] = value
  }

  let stored: Attribution = {}
  try {
    stored = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) ?? "{}") as Attribution
  } catch {
    stored = {}
  }

  // New campaign parameters replace older ones; otherwise keep what we have.
  const hasNewCampaign = Object.keys(fromUrl).length > 0
  const next: Attribution = hasNewCampaign
    ? {
        ...fromUrl,
        referrer: clean(document.referrer) || undefined,
        landing_path: window.location.pathname,
      }
    : {
        ...stored,
        referrer: stored.referrer ?? (clean(document.referrer) || undefined),
        landing_path: stored.landing_path ?? window.location.pathname,
      }

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage can be blocked (private mode); attribution still works for this page view.
  }
  return next
}

export function getAttribution(): Attribution {
  return captureAttribution()
}
