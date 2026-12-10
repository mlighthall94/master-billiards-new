import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PERIMETER_LOGO, PERIMETER_PATH } from "@/lib/perimeter-content"

export function PerimeterPromo() {
  return (
    <section className="w-full bg-background px-4 py-10 lg:px-8 lg:py-20" aria-labelledby="perimeter-promo-heading">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl bg-black text-white lg:grid-cols-2">
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
          <Image
            src="/images/gallery/gallery-32.png"
            alt="Game room with two pool tables lit by Perimeter LED lights"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col items-start justify-center gap-4 p-6 lg:p-12">
          <Image
            src={PERIMETER_LOGO || "/placeholder.svg"}
            alt="Perimeter Billiard Lights"
            width={200}
            height={60}
            className="h-auto w-40 lg:w-52"
          />
          <p className="text-sm font-semibold uppercase tracking-widest text-white/60">New at Master Billiards</p>
          <h2 id="perimeter-promo-heading" className="text-2xl font-bold leading-tight text-balance lg:text-4xl">
            Official Perimeter Lights Dealer &amp; Installer
          </h2>
          <p className="text-base leading-relaxed text-white/80 text-pretty">
            Dimmable, glare-free LED lighting for 7ft, 8ft, and 9ft tables, supplied and installed by our team.
          </p>
          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-white py-6 text-base font-semibold text-black hover:bg-white/90 lg:px-8"
            >
              <Link href={PERIMETER_PATH}>
                See Perimeter Lights
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent py-6 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              <Link href={`${PERIMETER_PATH}#quote`}>Get a Quote</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
