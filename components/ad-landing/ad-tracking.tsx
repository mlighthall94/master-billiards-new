"use client"

import * as React from "react"
import Script from "next/script"
import { captureAttribution } from "@/lib/ad-attribution"
import { ensureGtag, GOOGLE_ADS_ID, META_PIXEL_ID } from "@/lib/ad-tracking"

const metaPixelSnippet = (pixelId: string) => `
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${pixelId}');
fbq('track','PageView');
`

/** Captures campaign attribution and loads the ad platform tags for the landing pages. */
export function AdTracking() {
  React.useEffect(() => {
    captureAttribution()

    if (GOOGLE_ADS_ID) {
      ensureGtag(GOOGLE_ADS_ID)
      window.gtag?.("config", GOOGLE_ADS_ID)
    }
  }, [])

  if (!META_PIXEL_ID) return null

  return (
    <Script
      id="meta-pixel"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: metaPixelSnippet(META_PIXEL_ID) }}
    />
  )
}
