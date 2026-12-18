"use client"

import * as React from "react"
import { Camera, CheckCircle2, Loader2, Phone, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { submitAdLead } from "@/app/actions/submit-ad-lead"
import { getAttribution } from "@/lib/ad-attribution"
import { trackLead } from "@/lib/ad-tracking"
import { TABLE_SIZES, type AdLandingConfig } from "@/lib/ad-landing-content"
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/landing-content"

const MAX_PHOTOS = 3
const MAX_PHOTO_EDGE = 1600

type FieldName = "name" | "phone" | "email" | "city" | "zip" | "destination" | "tableSize"

async function compressImage(file: File): Promise<string> {
  const objectUrl = URL.createObjectURL(file)
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = () => reject(new Error("decode"))
      img.src = objectUrl
    })
    const scale = Math.min(1, MAX_PHOTO_EDGE / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement("canvas")
    canvas.width = Math.round(image.naturalWidth * scale)
    canvas.height = Math.round(image.naturalHeight * scale)
    const context = canvas.getContext("2d")
    if (!context) throw new Error("canvas")
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL("image/jpeg", 0.78)
  } finally {
    URL.revokeObjectURL(objectUrl)
  }
}

export function AdQuoteForm({ config }: { config: AdLandingConfig }) {
  const cardRef = React.useRef<HTMLDivElement>(null)
  const [form, setForm] = React.useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    zip: "",
    destination: "",
    tableSize: "",
    details: "",
    website: "",
  })
  const [photos, setPhotos] = React.useState<string[]>([])
  const [photoError, setPhotoError] = React.useState<string | null>(null)
  const [errors, setErrors] = React.useState<Partial<Record<FieldName, string>>>({})
  const [submitting, setSubmitting] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)
  const [serverError, setServerError] = React.useState<string | null>(null)

  const isMove = config.collectsDestination

  const update = (field: keyof typeof form) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (field in errors) {
      setErrors((prev) => {
        const { [field as FieldName]: _removed, ...rest } = prev
        return rest
      })
    }
  }

  const validate = () => {
    const next: Partial<Record<FieldName, string>> = {}
    if (form.name.trim().length < 2) next.name = "Please enter your full name."
    if (form.phone.replace(/\D/g, "").length < 10) next.phone = "Please enter a valid phone number."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Please enter a valid email address."
    if (!form.city.trim()) next.city = isMove ? "Enter the pickup city." : "Enter your city."
    if (!/^\d{5}$/.test(form.zip.trim())) next.zip = "Enter a 5-digit ZIP."
    if (isMove && !form.destination.trim()) next.destination = "Tell us where it is going."
    if (!form.tableSize) next.tableSize = "Select your table size."
    return next
  }

  const handlePhotos = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    event.target.value = ""
    if (files.length === 0) return

    setPhotoError(null)
    const room = MAX_PHOTOS - photos.length
    if (room <= 0) {
      setPhotoError(`You can add up to ${MAX_PHOTOS} photos.`)
      return
    }

    try {
      const converted = await Promise.all(files.slice(0, room).map(compressImage))
      setPhotos((prev) => [...prev, ...converted].slice(0, MAX_PHOTOS))
      if (files.length > room) setPhotoError(`Only the first ${MAX_PHOTOS} photos were added.`)
    } catch {
      setPhotoError("We could not read that photo. Try a different one, or skip it and call us.")
    }
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (submitting) return

    const found = validate()
    if (Object.keys(found).length > 0) {
      setErrors(found)
      const first = (Object.keys(found) as FieldName[])[0]
      document.getElementById(`ad-${first}`)?.focus()
      return
    }

    setSubmitting(true)
    setServerError(null)
    const attribution = getAttribution()

    const result = await submitAdLead({
      service: config.service,
      name: form.name,
      phone: form.phone,
      email: form.email,
      city: form.city,
      zip: form.zip,
      destination: form.destination,
      tableSize: form.tableSize as "7ft" | "8ft" | "9ft" | "not-sure",
      details: form.details,
      photos,
      attribution: Object.fromEntries(
        Object.entries(attribution).filter((entry): entry is [string, string] => typeof entry[1] === "string"),
      ),
      website: form.website,
    })
    setSubmitting(false)

    if (!result.ok) {
      setServerError(result.error)
      return
    }

    trackLead({ service: config.serviceLabel, attribution, eventId: crypto.randomUUID() })
    setSubmitted(true)
    requestAnimationFrame(() => cardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }))
  }

  if (submitted) {
    return (
      <div ref={cardRef} role="status" className="flex flex-col items-center gap-4 py-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success/10">
          <CheckCircle2 className="h-7 w-7 text-success" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-foreground">Request received</h3>
          <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Thank you, {form.name.trim().split(" ")[0]}. We will reach out shortly with your quote. Need an answer
            sooner? Give us a call.
          </p>
        </div>
        <Button asChild variant="outline" className="h-12 w-full rounded-xl">
          <a href={PHONE_HREF}>
            <Phone className="mr-2 h-4 w-4" />
            {PHONE_DISPLAY}
          </a>
        </Button>
      </div>
    )
  }

  const fieldClass = "h-12 rounded-xl text-foreground"

  return (
    <div ref={cardRef}>
      <div className="mb-5 text-center">
        <h2 className="text-2xl font-bold text-foreground text-balance">{config.formTitle}</h2>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">{config.formSubtitle}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div>
          <Label htmlFor="ad-name" className="mb-1.5 block text-sm font-medium">
            Full name
          </Label>
          <Input
            id="ad-name"
            value={form.name}
            onChange={(e) => update("name")(e.target.value)}
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "ad-name-error" : undefined}
            className={fieldClass}
          />
          {errors.name && (
            <p id="ad-name-error" className="mt-1 text-xs text-destructive">
              {errors.name}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="ad-phone" className="mb-1.5 block text-sm font-medium">
              Phone
            </Label>
            <Input
              id="ad-phone"
              type="tel"
              inputMode="tel"
              value={form.phone}
              onChange={(e) => update("phone")(e.target.value)}
              placeholder="(603) 555-0123"
              autoComplete="tel"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "ad-phone-error" : undefined}
              className={fieldClass}
            />
            {errors.phone && (
              <p id="ad-phone-error" className="mt-1 text-xs text-destructive">
                {errors.phone}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="ad-email" className="mb-1.5 block text-sm font-medium">
              Email
            </Label>
            <Input
              id="ad-email"
              type="email"
              inputMode="email"
              value={form.email}
              onChange={(e) => update("email")(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "ad-email-error" : undefined}
              className={fieldClass}
            />
            {errors.email && (
              <p id="ad-email-error" className="mt-1 text-xs text-destructive">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-[1fr_7.5rem] gap-4">
          <div>
            <Label htmlFor="ad-city" className="mb-1.5 block text-sm font-medium">
              {isMove ? "Pickup city" : "City"}
            </Label>
            <Input
              id="ad-city"
              value={form.city}
              onChange={(e) => update("city")(e.target.value)}
              autoComplete="address-level2"
              aria-invalid={!!errors.city}
              aria-describedby={errors.city ? "ad-city-error" : undefined}
              className={fieldClass}
            />
            {errors.city && (
              <p id="ad-city-error" className="mt-1 text-xs text-destructive">
                {errors.city}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="ad-zip" className="mb-1.5 block text-sm font-medium">
              ZIP code
            </Label>
            <Input
              id="ad-zip"
              inputMode="numeric"
              maxLength={5}
              value={form.zip}
              onChange={(e) => update("zip")(e.target.value.replace(/\D/g, ""))}
              autoComplete="postal-code"
              aria-invalid={!!errors.zip}
              aria-describedby={errors.zip ? "ad-zip-error" : undefined}
              className={fieldClass}
            />
            {errors.zip && (
              <p id="ad-zip-error" className="mt-1 text-xs text-destructive">
                {errors.zip}
              </p>
            )}
          </div>
        </div>

        {isMove && (
          <div>
            <Label htmlFor="ad-destination" className="mb-1.5 block text-sm font-medium">
              Destination city, state, and ZIP
            </Label>
            <Input
              id="ad-destination"
              value={form.destination}
              onChange={(e) => update("destination")(e.target.value)}
              placeholder="Portland, ME 04101"
              aria-invalid={!!errors.destination}
              aria-describedby={errors.destination ? "ad-destination-error" : undefined}
              className={fieldClass}
            />
            {errors.destination && (
              <p id="ad-destination-error" className="mt-1 text-xs text-destructive">
                {errors.destination}
              </p>
            )}
          </div>
        )}

        <fieldset>
          <legend className="mb-1.5 text-sm font-medium text-foreground">Pool table size</legend>
          <div id="ad-tableSize" tabIndex={-1} className="grid grid-cols-4 gap-2 outline-none">
            {TABLE_SIZES.map((size) => {
              const active = form.tableSize === size.value
              return (
                <button
                  key={size.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update("tableSize")(size.value)}
                  className={`h-12 rounded-xl border text-sm font-semibold text-foreground transition-all active:scale-[0.98] ${
                    active ? "border-primary bg-primary/[0.06] shadow-sm" : "border-border hover:border-foreground/30"
                  }`}
                >
                  {size.label}
                </button>
              )
            })}
          </div>
          {errors.tableSize && <p className="mt-1 text-xs text-destructive">{errors.tableSize}</p>}
        </fieldset>

        <div>
          <Label htmlFor="ad-details" className="mb-1.5 block text-sm font-medium">
            Additional project details <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Textarea
            id="ad-details"
            value={form.details}
            onChange={(e) => update("details")(e.target.value)}
            rows={3}
            maxLength={2000}
            placeholder={
              isMove ? "Stairs, access, slate type, timing, other items to move" : "Cloth color, current condition, timing"
            }
            className="rounded-xl text-foreground"
          />
        </div>

        <div>
          <span className="mb-1.5 block text-sm font-medium text-foreground">
            Photos <span className="font-normal text-muted-foreground">(optional)</span>
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {photos.map((photo, index) => (
              <div key={index} className="relative h-16 w-16 overflow-hidden rounded-lg border border-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo || "/placeholder.svg"} alt={`Your photo ${index + 1}`} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== index))}
                  aria-label={`Remove photo ${index + 1}`}
                  className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
            {photos.length < MAX_PHOTOS && (
              <label
                htmlFor="ad-photos"
                className="flex h-16 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/40 focus-within:ring-2 focus-within:ring-ring"
              >
                <Camera className="h-4 w-4" />
                Add photo
                <input
                  id="ad-photos"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotos}
                  className="sr-only"
                />
              </label>
            )}
          </div>
          {photoError && (
            <p className="mt-1 text-xs text-destructive" role="alert">
              {photoError}
            </p>
          )}
        </div>

        {/* Honeypot: hidden from people and assistive tech, bots tend to fill it */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor="ad-website">Website</label>
          <input
            id="ad-website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => update("website")(e.target.value)}
          />
        </div>

        {serverError && (
          <p className="text-sm text-destructive" role="alert">
            {serverError}
          </p>
        )}

        <Button type="submit" size="lg" disabled={submitting} className="h-14 w-full rounded-xl text-base font-semibold">
          {submitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Sending...
            </>
          ) : (
            "Get My Free Quote"
          )}
        </Button>

        <p className="text-center text-xs leading-relaxed text-muted-foreground">
          No obligation. We will never share your information.
        </p>
      </form>
    </div>
  )
}
