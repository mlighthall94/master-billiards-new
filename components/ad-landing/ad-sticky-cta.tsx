"use client"

import * as React from "react"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/landing-content"

/**
 * Mobile-only bar that keeps the quote button in reach. It stays out of the way
 * while the hero button or the form itself is already on screen.
 */
export function AdStickyCta() {
  const [heroCtaVisible, setHeroCtaVisible] = React.useState(true)
  const [formVisible, setFormVisible] = React.useState(false)
  const hidden = heroCtaVisible || formVisible

  React.useEffect(() => {
    const watch = (id: string, onChange: (visible: boolean) => void, threshold: number) => {
      const target = document.getElementById(id)
      if (!target) return undefined
      const observer = new IntersectionObserver(([entry]) => onChange(entry.isIntersecting), { threshold })
      observer.observe(target)
      return observer
    }
    const hero = watch("ad-hero-cta", setHeroCtaVisible, 0.5)
    const form = watch("quote", setFormVisible, 0.15)
    return () => {
      hero?.disconnect()
      form?.disconnect()
    }
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur transition-transform duration-300 lg:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
      aria-hidden={hidden}
    >
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <Button asChild size="lg" className="h-12 flex-1 rounded-xl text-base font-semibold">
          <a href="#quote" tabIndex={hidden ? -1 : 0}>
            Get a Free Quote
          </a>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-12 w-12 shrink-0 rounded-xl p-0">
          <a href={PHONE_HREF} aria-label={`Call ${PHONE_DISPLAY}`} tabIndex={hidden ? -1 : 0}>
            <Phone className="h-5 w-5" />
          </a>
        </Button>
      </div>
    </div>
  )
}
