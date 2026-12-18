import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Check, Phone } from "lucide-react"
import { MobileNavbar } from "@/components/mobile-navbar"
import { Footer } from "@/components/footer"
import { PageBanner } from "@/components/page-banner"
import { CtaBanner } from "@/components/cta-banner"
import { BreadcrumbJsonLd } from "@/components/breadcrumb-json-ld"
import { Button } from "@/components/ui/button"
import { pageMetadata } from "@/lib/seo"
import { getService, services } from "@/lib/services-content"
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/landing-content"

const SITE_URL = "https://www.masterbilliards.co"

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  })
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const otherServices = services.filter((s) => s.slug !== service.slug)

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/services/${service.slug}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.metaDescription,
    url: `${SITE_URL}/services/${service.slug}`,
    image: `${SITE_URL}${service.image}`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: [
      { "@type": "State", name: "New Hampshire" },
      { "@type": "State", name: "Massachusetts" },
      { "@type": "State", name: "Maine" },
    ],
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <BreadcrumbJsonLd
        trail={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
      />
      <MobileNavbar />
      <main className="w-full flex-1">
        <PageBanner
          title={service.h1}
          crumbLabel={service.name}
          subtitle={service.summary}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
          ]}
        />

        <section className="mx-auto w-full max-w-lg px-4 py-10 lg:grid lg:max-w-6xl lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-8 lg:py-20">
          <div>
            <p className="text-base leading-relaxed text-foreground text-pretty lg:text-lg">{service.intro}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 px-8 text-base font-semibold">
                <Link href="/quote">Get a Free Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 bg-transparent px-8 text-base font-semibold">
                <a href={PHONE_HREF}>
                  <Phone className="mr-2 h-4 w-4" />
                  {PHONE_DISPLAY}
                </a>
              </Button>
            </div>
          </div>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-xl bg-secondary lg:mt-0">
            <Image
              src={service.image || "/placeholder.svg"}
              alt={service.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </section>

        <section className="border-y border-border bg-secondary px-4 py-10 lg:py-16">
          <div className="mx-auto w-full max-w-lg lg:max-w-3xl">
            <h2 className="text-xl font-bold text-foreground text-balance lg:text-3xl">What is included</h2>
            <ul className="mt-6 flex flex-col gap-3">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary">
                    <Check className="h-3.5 w-3.5 text-primary-foreground" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-foreground lg:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-4 py-10 lg:py-16">
          <div className="mx-auto w-full max-w-lg lg:max-w-3xl">
            <h2 className="text-xl font-bold text-foreground text-balance lg:text-3xl">Common questions</h2>
            <dl className="mt-6 flex flex-col gap-6">
              {service.faqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="font-semibold text-foreground">{faq.question}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted-foreground lg:text-base">{faq.answer}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground lg:text-base">
              Master Billiards is a family-run, fully insured business based in Plaistow, NH, serving New Hampshire,
              Massachusetts, and Maine.
            </p>
          </div>
        </section>

        <section className="border-t border-border px-4 py-10 lg:py-16" aria-labelledby="other-services-heading">
          <div className="mx-auto w-full max-w-lg lg:max-w-6xl lg:px-8">
            <h2 id="other-services-heading" className="text-xl font-bold text-foreground lg:text-3xl">
              Other services
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {otherServices.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/services/${other.slug}`}
                    className="group flex h-full items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md"
                  >
                    <span>
                      <span className="block font-semibold text-foreground">{other.name}</span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">{other.summary}</span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaBanner title={`Need ${service.name.toLowerCase()}?`} subtitle="Tell us about your table and we will send a free estimate." />
      </main>
      <Footer />
    </div>
  )
}
