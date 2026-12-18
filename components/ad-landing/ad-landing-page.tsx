import Image from "next/image"
import { Phone, ShieldCheck, Star, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { AdQuoteForm } from "@/components/ad-landing/ad-quote-form"
import { AdReviews } from "@/components/ad-landing/ad-reviews"
import { AdStickyCta } from "@/components/ad-landing/ad-sticky-cta"
import { AdTracking } from "@/components/ad-landing/ad-tracking"
import { getGoogleReviews } from "@/lib/google-reviews"
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/landing-content"
import type { AdLandingConfig } from "@/lib/ad-landing-content"
import { cn } from "@/lib/utils"

export async function AdLandingPage({ config }: { config: AdLandingConfig }) {
  const reviews = await getGoogleReviews()

  return (
    <div className="min-h-dvh bg-background">
      <AdTracking />

      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 lg:px-8">
          <Logo className="h-9 w-auto text-foreground" />
          <a
            href={PHONE_HREF}
            className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-foreground hover:bg-secondary"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-black lg:min-h-[640px]">
          <Image
            src={config.heroImage || "/placeholder.svg"}
            alt={config.heroAlt}
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover"
            style={{ objectPosition: config.heroPosition }}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-black/20" />

          <div className="mx-auto w-full max-w-6xl px-4 pb-10 pt-24 lg:px-8 lg:pb-20">
            <div className="max-w-2xl text-white">
              <p className="text-sm font-semibold uppercase tracking-widest text-white/75">{config.eyebrow}</p>
              <h1 className="mt-3 text-4xl font-bold leading-[1.05] text-balance lg:text-6xl">{config.headline}</h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 text-pretty lg:text-xl">
                {config.subhead}
              </p>

              <Button
                asChild
                size="lg"
                className="mt-7 h-14 w-full rounded-xl bg-white px-10 text-base font-semibold text-black hover:bg-white/90 sm:w-auto lg:h-16 lg:text-lg"
              >
                <a id="ad-hero-cta" href="#quote">
                  Get a Free Quote
                </a>
              </Button>

              <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80">
                {reviews.isLive && (
                  <li className="flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                    {reviews.rating.toFixed(1)} on Google
                  </li>
                )}
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Fully insured
                </li>
                <li className="flex items-center gap-1.5">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  Family-run
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Work */}
        <section className="px-4 py-12 lg:px-8 lg:py-20" aria-labelledby="ad-work-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="ad-work-heading" className="text-center text-2xl font-bold text-foreground text-balance lg:text-4xl">
              Recent work
            </h2>
            <ul className="mt-8 grid grid-cols-2 gap-2 lg:mt-12 lg:grid-cols-3 lg:gap-3">
              {config.work.map((photo, index) => (
                <li
                  key={photo.src}
                  className={cn(
                    "relative aspect-square overflow-hidden rounded-xl bg-secondary",
                    index === 0 && "col-span-2 row-span-2 lg:col-span-2",
                    // Mobile shows 7 tiles (even rows); the 3-column desktop mosaic holds 6.
                    index === 6 && "lg:hidden",
                  )}
                >
                  <Image
                    src={photo.src || "/placeholder.svg"}
                    alt={photo.alt}
                    fill
                    sizes={index === 0 ? "(min-width: 1152px) 720px, 100vw" : "(min-width: 1152px) 360px, 50vw"}
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Process */}
        <section className="border-y border-border bg-secondary px-4 py-12 lg:px-8 lg:py-20" aria-labelledby="ad-process-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="ad-process-heading" className="text-center text-2xl font-bold text-foreground text-balance lg:text-4xl">
              How it works
            </h2>
            <ol className="mt-8 grid gap-4 lg:mt-12 lg:grid-cols-3 lg:gap-6">
              {config.steps.map((step, index) => (
                <li key={step.title} className="flex gap-4 rounded-xl bg-card p-5 lg:flex-col lg:p-7">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground lg:text-base">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <AdReviews data={reviews} />

        {/* Quote form */}
        <section
          id="quote"
          className={cn("scroll-mt-16 px-4 py-12 lg:px-8 lg:py-20", reviews.isLive ? "bg-secondary" : "bg-background")}
          aria-label="Request a free quote"
        >
          <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card p-5 shadow-sm lg:p-8">
            <AdQuoteForm config={config} />
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-4 py-8 text-center text-sm text-muted-foreground lg:px-8">
        <p className="font-medium text-foreground">Master Billiards, LLC</p>
        <p className="mt-1">130 Main St #11, Plaistow, NH 03865 · Mon to Fri, 8am to 5pm</p>
        <p className="mt-1">
          <a href={PHONE_HREF} className="font-semibold text-foreground underline-offset-4 hover:underline">
            {PHONE_DISPLAY}
          </a>
        </p>
      </footer>

      <AdStickyCta />
    </div>
  )
}
