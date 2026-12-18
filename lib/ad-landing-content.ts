export type AdService = "recovering" | "relocation"

export interface AdLandingConfig {
  slug: string
  service: AdService
  /** Human-readable service name used in forms, emails, and analytics */
  serviceLabel: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  headline: string
  subhead: string
  heroImage: string
  heroAlt: string
  /** CSS object-position for the hero crop */
  heroPosition: string
  /** Exactly seven photos: one featured plus six supporting tiles */
  work: { src: string; alt: string }[]
  steps: { title: string; body: string }[]
  formTitle: string
  formSubtitle: string
  /** Moving requests also collect a destination */
  collectsDestination: boolean
}

export const TABLE_SIZES = [
  { value: "7ft", label: "7 ft" },
  { value: "8ft", label: "8 ft" },
  { value: "9ft", label: "9 ft" },
  { value: "not-sure", label: "Not sure" },
] as const

export const adLandingPages: Record<AdService, AdLandingConfig> = {
  recovering: {
    slug: "pool-table-recovering",
    service: "recovering",
    serviceLabel: "Pool Table Recovering",
    metaTitle: "Pool Table Recovering in NH, MA & ME",
    metaDescription:
      "Fresh cloth, tight and smooth. Professional pool table recovering across New Hampshire, Massachusetts, and Maine. Get a free quote.",
    eyebrow: "Pool Table Recovering",
    headline: "New Cloth. Like-New Play.",
    subhead:
      "Professional pool table recovering for homes and game rooms across New Hampshire, Massachusetts, and Maine.",
    heroImage: "/images/hero-recover.png",
    heroAlt: "Master Billiards technician recovering a pool table with fresh green cloth",
    heroPosition: "72% 50%",
    work: [
      {
        src: "/images/gallery/gallery-11.png",
        alt: "Freshly recovered pool table with bright blue cloth in a game room",
      },
      {
        src: "/images/gallery/gallery-21.png",
        alt: "Red-railed pool table with new blue cloth in a bar setting",
      },
      {
        src: "/images/gallery/gallery-9.png",
        alt: "Wood-rail pool table with smooth new blue cloth",
      },
      {
        src: "/images/gallery/gallery-14.png",
        alt: "Pool tables with new blue cloth under overhead lighting",
      },
      {
        src: "/images/gallery/gallery-7.png",
        alt: "Olhausen pool table with fresh blue cloth",
      },
      {
        src: "/images/gallery/gallery-17.png",
        alt: "Pool table with new blue cloth in a dimly lit game room",
      },
      {
        src: "/images/gallery/gallery-4.png",
        alt: "Pool table with new cloth in a bright room with large windows",
      },
    ],
    steps: [
      {
        title: "Tell us about your table",
        body: "Send your size, location, and a photo if you have one.",
      },
      {
        title: "Confirm cloth and schedule",
        body: "We follow up with your cloth options, your quote, and a date.",
      },
      {
        title: "We recover it",
        body: "New cloth installed tight and smooth, ready to play.",
      },
    ],
    formTitle: "Get Your Free Quote",
    formSubtitle: "Tell us about your table. We will reach out with your quote.",
    collectsDestination: false,
  },
  relocation: {
    slug: "pool-table-moving",
    service: "relocation",
    serviceLabel: "Pool Table Moving",
    metaTitle: "Pool Table Moving in NH, MA & ME",
    metaDescription:
      "Careful disassembly, protected transport, and precise reassembly. Professional pool table moving across New Hampshire, Massachusetts, and Maine. Get a free quote.",
    eyebrow: "Pool Table Moving",
    headline: "Moved Right. Set Up Level.",
    subhead:
      "Careful disassembly, protected transport, and precise reassembly. Serving New Hampshire, Massachusetts, and Maine.",
    heroImage: "/images/hero-slate-work.png",
    heroAlt: "Master Billiards technician drilling into pool table slate during reassembly",
    heroPosition: "50% 30%",
    work: [
      {
        src: "/images/gallery/gallery-10.png",
        alt: "Pool table slate pieces staged in a large room before setup",
      },
      {
        src: "/images/gallery/gallery-20.png",
        alt: "Master Billiards tool cases and transport cart loaded on site",
      },
      {
        src: "/images/gallery/gallery-31.png",
        alt: "Master Billiards technician carefully working on a pool table",
      },
      {
        src: "/images/gallery/gallery-24.png",
        alt: "Pool table disassembled with cloth strips laid out during service",
      },
      {
        src: "/images/gallery/gallery-8.png",
        alt: "Pool table set up in a finished game room",
      },
      {
        src: "/images/gallery/gallery-2.png",
        alt: "Two pool tables set up and ready to play",
      },
      {
        src: "/images/gallery/gallery-14.png",
        alt: "Pool tables set up in a game room under overhead lighting",
      },
    ],
    steps: [
      {
        title: "Tell us where it is going",
        body: "Send your pickup and destination and we will quote the move.",
      },
      {
        title: "We disassemble and protect",
        body: "Slate, rails, and hardware are wrapped, bagged, and secured.",
      },
      {
        title: "We reassemble and level",
        body: "Your table is set up at the new location and leveled to play true.",
      },
    ],
    formTitle: "Get Your Free Quote",
    formSubtitle: "Tell us about your table and the move. We will reach out with your quote.",
    collectsDestination: true,
  },
}
