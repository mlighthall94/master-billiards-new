import type { Metadata } from "next"
import { AdLandingPage } from "@/components/ad-landing/ad-landing-page"
import { adLandingPages } from "@/lib/ad-landing-content"

const config = adLandingPages.recovering

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  // Paid-traffic page: keep it out of organic search results.
  robots: { index: false, follow: false },
  alternates: { canonical: `/${config.slug}` },
}

export default function PoolTableRecoveringPage() {
  return <AdLandingPage config={config} />
}
