"use server"

import { z } from "zod"
import { submitQuote } from "@/app/actions/submit-quote"

const MAX_PHOTOS = 3
const MAX_PHOTO_CHARS = 3_000_000

const attributionKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "referrer",
  "landing_path",
] as const

const text = (max: number) => z.string().trim().max(max)

const adLeadSchema = z.object({
  service: z.enum(["recovering", "relocation"]),
  name: text(100).min(2, "Please enter your full name."),
  phone: text(40).refine((v) => v.replace(/\D/g, "").length >= 10, "Please enter a valid phone number."),
  email: text(200).email("Please enter a valid email address."),
  city: text(80).min(1, "Please enter your city."),
  zip: z.string().trim().regex(/^\d{5}$/, "Please enter a 5-digit ZIP code."),
  destination: text(200).optional().default(""),
  tableSize: z.enum(["7ft", "8ft", "9ft", "not-sure"]),
  details: text(2000).optional().default(""),
  photos: z
    .array(z.string().max(MAX_PHOTO_CHARS).regex(/^data:image\/(jpeg|png|webp);base64,/))
    .max(MAX_PHOTOS)
    .optional()
    .default([]),
  attribution: z.record(z.string(), z.string().max(300)).optional().default({}),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().optional().default(""),
})

export type AdLeadInput = z.input<typeof adLeadSchema>

type SubmitResult = { ok: true } | { ok: false; error: string }

const serviceLabels = {
  recovering: "Pool Table Recovering",
  relocation: "Pool Table Moving",
} as const

export async function submitAdLead(input: AdLeadInput): Promise<SubmitResult> {
  const parsed = adLeadSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Please check your details and try again." }
  }
  const data = parsed.data

  // Silently accept bot submissions without delivering them.
  if (data.website) return { ok: true }

  if (data.service === "relocation" && !data.destination) {
    return { ok: false, error: "Please tell us where the table is going." }
  }

  const attributionLines = attributionKeys
    .map((key) => [key, data.attribution[key]] as const)
    .filter(([, value]) => Boolean(value))
    .map(([key, value]) => `${key}: ${value}`)

  const location = `${data.city}, ${data.zip}`
  const isMove = data.service === "relocation"

  const notes = [
    `[Ad Landing Page: ${serviceLabels[data.service]}]`,
    isMove ? `Pickup: ${location}` : `City / ZIP: ${location}`,
    isMove ? `Destination: ${data.destination}` : "",
    data.details ? `Details: ${data.details}` : "",
    attributionLines.length ? `\nCampaign attribution\n${attributionLines.join("\n")}` : "Campaign attribution: direct / none",
  ]
    .filter(Boolean)
    .join("\n")

  return submitQuote({
    services: [data.service],
    tableSize: data.tableSize,
    clothGrade: "",
    clothColor: "",
    moveType: "",
    accessType: "",
    name: data.name,
    phone: data.phone,
    email: data.email,
    address: isMove ? `Pickup: ${location}` : location,
    notes,
    images: data.photos,
  })
}
