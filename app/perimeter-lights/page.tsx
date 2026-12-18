import type { Metadata } from "next"
import Image from "next/image"
import { ArrowDown, Check, Phone, ShieldCheck, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { MobileNavbar } from "@/components/mobile-navbar"
import { Footer } from "@/components/footer"
import { PerimeterLeadForm } from "@/components/perimeter-lead-form"
import { PerimeterMediaGallery } from "@/components/perimeter-media-gallery"
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/landing-content"
import {
  PERIMETER_LOGO,
  installSteps,
  perimeterFaqs,
  perimeterFeatures,
  perimeterMedia,
  perimeterSharedSpecs,
  perimeterSizes,
} from "@/lib/perimeter-content"

const TITLE = "Perimeter Lights Pool Table Lighting | Official Dealer & Installer"
const DESCRIPTION =
  "Master Billiards is an official Perimeter Lights dealer and installer. Dimmable LED billiard lights for 7ft, 8ft, and 9ft tables, professionally installed across NH, MA, and New England."

export const metadata: Metadata = {
  // Absolute so the site template does not push the title past what Google displays.
  title: { absolute: "Perimeter Lights Pool Table Lighting | Master Billiards" },
  description: DESCRIPTION,
  alternates: { canonical: "/perimeter-lights" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/images/hero-2.jpg", alt: "Pool tables beneath Perimeter LED billiard lights" }],
  },
}

const heroPoints = [
  "7ft, 8ft, and 9ft sizes",
  "Dimmable with included remote",
  "Professionally installed by our team",
]

export default function PerimeterLightsPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <MobileNavbar title="Perimeter Lights" backHref="/" mobileSticky={false} />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-black text-white">
          <Image
            src="/images/hero-2.jpg"
            alt="Two pool tables beneath glowing rectangular Perimeter LED lights"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-[50%_30%]"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 to-black/30 lg:bg-gradient-to-r lg:from-black lg:via-black/70 lg:to-black/10" />

          <div className="mx-auto flex min-h-[520px] max-w-6xl flex-col justify-end px-4 pb-10 pt-24 lg:min-h-[640px] lg:justify-center lg:px-8 lg:py-24">
            <div className="max-w-xl">
              <Image
                src={PERIMETER_LOGO || "/placeholder.svg"}
                alt="Perimeter Billiard Lights"
                width={240}
                height={72}
                priority
                className="h-auto w-44 lg:w-60"
              />

              <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-white/70">
                Official dealer &amp; installer
              </p>
              <h1 className="mt-2 text-3xl font-bold leading-tight text-balance lg:text-5xl lg:leading-[1.05]">
                The Best Light Your Pool Table Has Ever Had
              </h1>
              <p className="mt-3 text-base leading-relaxed text-white/80 text-pretty lg:mt-4 lg:text-xl">
                Master Billiards is now an official Perimeter Lights dealer. We supply and install sleek, dimmable
                LED billiard lighting across New Hampshire, Massachusetts, and New England.
              </p>

              <ul className="mt-5 flex flex-col gap-2">
                {heroPoints.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm text-white/90">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent">
                      <Check className="h-3.5 w-3.5 text-accent-foreground" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="bg-white py-6 text-base font-semibold text-black hover:bg-white/90 lg:px-10"
                >
                  <a href="#quote">
                    Get a Free Quote
                    <ArrowDown className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/40 bg-transparent py-6 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
                >
                  <a href={PHONE_HREF}>
                    <Phone className="mr-2 h-5 w-5" />
                    {PHONE_DISPLAY}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-b border-border bg-secondary">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-4 text-sm text-foreground lg:px-8">
            <span className="flex items-center gap-2">
              <span className="flex" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </span>
              5.0 on Google
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-accent" />
              Fully insured installs
            </span>
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-accent" />
              Official Perimeter Lights dealer
            </span>
          </div>
        </section>

        {/* Why Perimeter */}
        <section className="mx-auto max-w-6xl px-4 py-12 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-balance text-foreground lg:text-4xl">
              Lighting That Plays as Good as It Looks
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground lg:mt-4 lg:text-lg">
              Perimeter&apos;s rectangular LED design is built around one job: lighting every inch of your table
              evenly, with a clean modern look overhead.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
            {perimeterFeatures.map((feature) => {
              const Icon = feature.icon
              return (
                <div key={feature.title} className="rounded-xl border border-border bg-card p-5 lg:p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 lg:h-12 lg:w-12">
                    <Icon className="h-5 w-5 text-primary lg:h-6 lg:w-6" />
                  </div>
                  <h3 className="mt-3 font-semibold leading-snug text-foreground">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Sizes */}
        <section className="border-y border-border bg-secondary">
          <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold text-balance text-foreground lg:text-4xl">
                Sized to Fit Your Table
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground lg:mt-4 lg:text-lg">
                Pick the light that matches your table. Not sure which one you need? We will help you choose.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-12 lg:gap-6">
              {perimeterSizes.map((option) => (
                <div key={option.size} className="rounded-xl border border-border bg-card p-6 text-center lg:p-8">
                  <p className="text-5xl font-bold tracking-tight text-foreground lg:text-6xl">{option.size}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{option.label}</p>
                  <dl className="mt-5 divide-y divide-border border-t border-border text-sm">
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-muted-foreground">Power</dt>
                      <dd className="font-semibold text-foreground">{option.watts}</dd>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-muted-foreground">Brightness</dt>
                      <dd className="font-semibold text-foreground">{option.lumens}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-border bg-card p-5 lg:mt-8 lg:p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Every size includes
              </h3>
              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 lg:grid-cols-6">
                {perimeterSharedSpecs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-xs text-muted-foreground">{spec.label}</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-foreground">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-4 text-center text-sm text-muted-foreground">
              Have a larger table or more than one in the room? Mention it in the form and we will confirm options.
            </p>
          </div>
        </section>

        {/* Our installs */}
        <section className="mx-auto max-w-6xl px-4 py-12 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-balance text-foreground lg:text-4xl">
              Recent Perimeter Installs
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground lg:mt-4 lg:text-lg">
              Real game rooms, hung and finished by our team.
            </p>
          </div>

          <div className="mt-8 lg:mt-12">
            <PerimeterMediaGallery items={perimeterMedia} />
          </div>
        </section>

        {/* Install process */}
        <section className="border-y border-border bg-secondary">
          <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold text-balance text-foreground lg:text-4xl">
                From Quote to Lights On
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground lg:mt-4 lg:text-lg">
                One local crew handles the light, the install, and the details.
              </p>
            </div>

            <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
              {installSteps.map((step, index) => (
                <li key={step.title} className="rounded-xl border border-border bg-card p-5 lg:p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <h3 className="mt-3 font-semibold leading-snug text-foreground">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Quote form */}
        <section id="quote" className="scroll-mt-4 bg-black text-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-20">
            <div>
              <Image
                src={PERIMETER_LOGO || "/placeholder.svg"}
                alt=""
                width={200}
                height={60}
                className="h-auto w-36 lg:w-48"
              />
              <h2 className="mt-5 text-2xl font-bold leading-tight text-balance lg:text-4xl">
                Get Your Free Perimeter Lights Quote
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/80 lg:mt-4 lg:text-lg">
                Tell us about your table and room. We will confirm the right size and send you a clear price for the
                light and installation.
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {["Free, no-obligation quote", "Official dealer pricing and support", "Install by the Master Billiards crew"].map(
                  (point) => (
                    <li key={point} className="flex items-center gap-3 text-sm text-white/90">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent">
                        <Check className="h-3.5 w-3.5 text-accent-foreground" />
                      </span>
                      {point}
                    </li>
                  ),
                )}
              </ul>
              <p className="mt-6 text-sm text-white/70">
                Prefer to talk?{" "}
                <a href={PHONE_HREF} className="font-semibold text-white underline underline-offset-4">
                  {PHONE_DISPLAY}
                </a>{" "}
                &middot; Mon&ndash;Fri 8am&ndash;5pm
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 text-card-foreground shadow-xl lg:p-8">
              <PerimeterLeadForm />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-4 py-12 lg:px-8 lg:py-20">
          <h2 className="text-center text-2xl font-bold text-balance text-foreground lg:text-4xl">
            Perimeter Lights FAQ
          </h2>
          <Accordion type="single" collapsible className="mt-8 lg:mt-10">
            {perimeterFaqs.map((faq, index) => (
              <AccordionItem key={faq.q} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-base font-semibold">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>

      <Footer />
    </div>
  )
}
