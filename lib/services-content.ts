export interface ServiceContent {
  slug: string
  /** Short name used in navigation, cards, and structured data */
  name: string
  /** Title tag (the site template appends "| Master Billiards LLC") */
  metaTitle: string
  metaDescription: string
  h1: string
  /** One-sentence summary used on cards and as the banner subtitle */
  summary: string
  intro: string
  included: string[]
  image: string
  imageAlt: string
  faqs: { question: string; answer: string }[]
}

export const services: ServiceContent[] = [
  {
    slug: "pool-table-moving",
    name: "Pool Table Moving",
    metaTitle: "Pool Table Movers in NH & MA",
    metaDescription:
      "Fully insured pool table moving across New Hampshire and Massachusetts. Careful disassembly, protected transport, and precision reassembly. Call 603-231-5345.",
    h1: "Pool Table Moving in New Hampshire & Massachusetts",
    summary: "Disassembly, protected transport, and precision setup.",
    intro:
      "Moving a pool table is heavy, precise work. We disassemble your table, protect every piece for the trip, and reassemble and level it at the new location so it plays true from the first shot.",
    included: [
      "Complete disassembly and professional reassembly",
      "Slate handled, transported, and re-leveled the right way",
      "Enclosed trailer transport, with blankets and moving wrap on every rail, leg, and finished surface",
      "Custom dollies and slate carts for safe handling of heavy slate",
      "Hardware bags and padded cases for bolts, pockets, and small parts",
      "Fully insured, from pickup to final setup",
    ],
    image: "/images/gallery/gallery-10.png",
    imageAlt: "Pool table slate pieces staged in a large room before reassembly",
    faqs: [
      {
        question: "Do you move more than pool tables?",
        answer:
          "Yes. We also move shuffleboard tables, arcade games, bars, and full game rooms, including the large or delicate pieces other movers will not take.",
      },
      {
        question: "Is the table re-leveled after the move?",
        answer:
          "Yes. Reassembly includes setting the slate and leveling the table at its new location so the playing surface is true.",
      },
      {
        question: "Where do you travel?",
        answer:
          "We are based in Plaistow, NH and serve New Hampshire, Massachusetts, and the rest of New England. Tell us your pickup and destination for a free quote.",
      },
    ],
  },
  {
    slug: "pool-table-recovery",
    name: "Re-felting & Recovery",
    metaTitle: "Pool Table Re-felting in NH & MA",
    metaDescription:
      "Professional pool table re-felting and recovery in New Hampshire and Massachusetts. Tournament-grade cloth in many colors, installed tight and smooth. Free quotes.",
    h1: "Pool Table Re-felting & Recovery in New Hampshire & Massachusetts",
    summary: "Premium cloth in any color, installed tight and smooth.",
    intro:
      "Worn, torn, or faded cloth changes how a table plays and looks. We recover your table with tournament-grade felt, installed tight and wrinkle-free, in the color that fits your room.",
    included: [
      "Championship and tournament-grade cloth options",
      "A wide range of colors to match your room",
      "Tight, wrinkle-free installation for a fast, true playing surface",
      "Rails recovered for a consistent, clean finish",
    ],
    image: "/images/hero-recover.png",
    imageAlt: "Master Billiards technician recovering a pool table with new green cloth",
    faqs: [
      {
        question: "What cloth do you install?",
        answer:
          "We install premium worsted and woolen cloth from trusted brands, so you get the speed and durability that fits how you play.",
      },
      {
        question: "Can you match the colors in my room?",
        answer:
          "Yes. Choose from a wide range of colors and we will help you pick the right look for your space.",
      },
    ],
  },
  {
    slug: "pool-table-repair",
    name: "Repairs & Restoration",
    metaTitle: "Pool Table Repair in NH & MA",
    metaDescription:
      "Pool table repair and restoration in New Hampshire and Massachusetts. Cushions, pockets, rails, frames, and antique tables brought back to life. Free quotes.",
    h1: "Pool Table Repair & Restoration in New Hampshire & Massachusetts",
    summary: "Rails, pockets, cushions, and frame restoration.",
    intro:
      "From cushions that no longer bounce to worn pockets and tired finishes, we repair what is needed and restore older tables so they play and look their best again.",
    included: [
      "Cushion and rubber replacement for a true rebound",
      "New pockets, leather, and hardware",
      "Rail replacement and frame, leg, and finish restoration",
      "An honest assessment, so you only pay to fix what needs fixing",
    ],
    image: "/images/hero-2.jpg",
    imageAlt: "Two pool tables in a game room serviced by Master Billiards",
    faqs: [
      {
        question: "My cushions do not bounce. Can you fix that?",
        answer:
          "Yes. Dead cushions are one of the most common repairs we do. We replace the rubber so the ball rebounds true again.",
      },
      {
        question: "Do you restore older or antique tables?",
        answer:
          "We do. We can refinish wood, replace worn parts, and bring heirloom tables back to their best.",
      },
    ],
  },
  {
    slug: "pool-table-leveling",
    name: "Leveling & Setup",
    metaTitle: "Pool Table Leveling in NH & MA",
    metaDescription:
      "Precision pool table leveling and slate setup in New Hampshire and Massachusetts. Fix rolling balls and uneven seams so every shot is fair. Free quotes.",
    h1: "Pool Table Leveling in New Hampshire & Massachusetts",
    summary: "Precision slate leveling for a flat, accurate surface.",
    intro:
      "If balls drift or curve on a slow roll, the slate is not level. We measure across the whole surface and correct it so the table plays true, and we do not leave until it does.",
    included: [
      "Precision slate leveling across the entire playing surface",
      "Seams set and filled for a smooth, continuous surface",
      "Corrects drifting and rolling balls",
      "Re-leveling for tables that were set up incorrectly by others",
    ],
    image: "/images/hero-slate-work.png",
    imageAlt: "Master Billiards technician working on pool table slate",
    faqs: [
      {
        question: "How do I know my table needs leveling?",
        answer:
          "If balls drift or curve when rolled slowly across the table, the slate is off. We measure the whole surface and correct it.",
      },
      {
        question: "Can you fix a table someone else set up?",
        answer:
          "Yes. We regularly re-level and re-seam tables that were installed incorrectly.",
      },
    ],
  },
  {
    slug: "pool-table-assembly",
    name: "Assembly & Installation",
    metaTitle: "Pool Table Assembly in NH & MA",
    metaDescription:
      "Professional pool table assembly and installation in New Hampshire and Massachusetts. New or used tables set up, seamed, and leveled so they are ready to play.",
    h1: "Pool Table Assembly & Installation in New Hampshire & Massachusetts",
    summary: "New or used tables assembled, leveled, and ready to play.",
    intro:
      "Bought a new or used table? We assemble it, install the slate properly, and level it so it is ready to play the day it arrives.",
    included: [
      "Assembly of new and used tables, any brand",
      "Slate installed, seamed, and leveled precisely",
      "New cloth installed if needed",
      "We handle the heavy lifting and setup",
    ],
    image: "/images/hero-modern.jpg",
    imageAlt: "New pool table assembled and installed in a game room",
    faqs: [
      {
        question: "I bought a table online. Can you set it up?",
        answer:
          "Yes. We assemble tables purchased anywhere, install the slate properly, and level it for true play.",
      },
      {
        question: "Do you install the cloth too?",
        answer:
          "We can install new cloth during assembly or work with the cloth that came with your table. It is your choice.",
      },
    ],
  },
  {
    slug: "pool-table-maintenance",
    name: "Maintenance & Cleaning",
    metaTitle: "Pool Table Maintenance in NH & MA",
    metaDescription:
      "Pool table maintenance, cloth cleaning, and tune-ups in New Hampshire and Massachusetts. Keep your table playing like new for years. Free quotes.",
    h1: "Pool Table Maintenance & Cleaning in New Hampshire & Massachusetts",
    summary: "Cloth care and tune-ups that extend the life of your table.",
    intro:
      "Regular care keeps the cloth, cushions, and level in great shape and helps prevent costly repairs later. We clean, inspect, and tune up your table so it keeps playing like new.",
    included: [
      "Cloth brushing and deep cleaning",
      "Cushion, rail, and pocket inspection",
      "Re-leveling and tightening tune-up",
      "Advice to keep your table in top shape",
    ],
    image: "/images/hero-bar.jpg",
    imageAlt: "Clean, well-maintained pool table in a bar setting",
    faqs: [
      {
        question: "How often should my table be serviced?",
        answer:
          "For regular play, an annual tune-up keeps the cloth, cushions, and level in great shape and helps prevent costly issues.",
      },
      {
        question: "Can you clean cloth without replacing it?",
        answer:
          "Yes. A professional deep clean removes chalk and debris and noticeably improves play without a full recovery.",
      },
    ],
  },
]

export function getService(slug: string): ServiceContent | undefined {
  return services.find((s) => s.slug === slug)
}
