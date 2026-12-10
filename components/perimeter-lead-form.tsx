"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, Loader2, Phone } from "lucide-react"
import { submitContact } from "@/app/actions/submit-contact"
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/landing-content"

const tableSizes = ["7ft", "8ft", "9ft", "Other / not sure"]
const lightCounts = ["1 light", "2 lights", "3 or more"]

export function PerimeterLeadForm() {
  const [submitted, setSubmitted] = React.useState(false)
  const [submitting, setSubmitting] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [form, setForm] = React.useState({
    name: "",
    phone: "",
    email: "",
    town: "",
    tableSize: "",
    lightCount: "",
    notes: "",
  })

  const canSubmit = form.name.trim() !== "" && form.phone.trim() !== "" && form.email.trim() !== "" && !submitting

  const update = (key: keyof typeof form) => (value: string) => setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    setSubmitting(true)
    setError(null)

    const details = [
      form.tableSize && `Table size: ${form.tableSize}`,
      form.lightCount && `Lights needed: ${form.lightCount}`,
      form.town.trim() && `Town / location: ${form.town.trim()}`,
      form.notes.trim() && `Notes: ${form.notes.trim()}`,
    ].filter(Boolean)

    const message = `[Perimeter Lights Lead] ${details.length ? details.join(" | ") : "Requested a Perimeter Lights quote."}`

    const result = await submitContact({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message,
    })
    setSubmitting(false)

    if (result.ok) {
      setSubmitted(true)
    } else {
      setError(result.error)
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-10 text-center" role="status">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success/10">
          <CheckCircle2 className="h-7 w-7 text-success" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-foreground">Request received!</h3>
          <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Thanks! We will reach out shortly with your Perimeter Lights quote. Need an answer now? Give us a call.
          </p>
        </div>
        <Button asChild variant="outline" className="w-full">
          <a href={PHONE_HREF}>
            <Phone className="mr-2 h-4 w-4" />
            {PHONE_DISPLAY}
          </a>
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="pl-name" className="mb-1 block text-sm font-medium">
            Name *
          </Label>
          <Input
            id="pl-name"
            value={form.name}
            onChange={(e) => update("name")(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
            className="h-12"
          />
        </div>
        <div>
          <Label htmlFor="pl-phone" className="mb-1 block text-sm font-medium">
            Phone *
          </Label>
          <Input
            id="pl-phone"
            type="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(e) => update("phone")(e.target.value)}
            placeholder="(603) 555-0123"
            autoComplete="tel"
            className="h-12"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="pl-email" className="mb-1 block text-sm font-medium">
          Email *
        </Label>
        <Input
          id="pl-email"
          type="email"
          inputMode="email"
          value={form.email}
          onChange={(e) => update("email")(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          className="h-12"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="pl-size" className="mb-1 block text-sm font-medium">
            Table size
          </Label>
          <Select value={form.tableSize} onValueChange={update("tableSize")}>
            <SelectTrigger id="pl-size" className="h-12 w-full">
              <SelectValue placeholder="Select size" />
            </SelectTrigger>
            <SelectContent>
              {tableSizes.map((size) => (
                <SelectItem key={size} value={size}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="pl-count" className="mb-1 block text-sm font-medium">
            How many lights?
          </Label>
          <Select value={form.lightCount} onValueChange={update("lightCount")}>
            <SelectTrigger id="pl-count" className="h-12 w-full">
              <SelectValue placeholder="Select quantity" />
            </SelectTrigger>
            <SelectContent>
              {lightCounts.map((count) => (
                <SelectItem key={count} value={count}>
                  {count}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="pl-town" className="mb-1 block text-sm font-medium">
          Town or zip code
        </Label>
        <Input
          id="pl-town"
          value={form.town}
          onChange={(e) => update("town")(e.target.value)}
          placeholder="Manchester, NH"
          autoComplete="address-level2"
          className="h-12"
        />
      </div>

      <div>
        <Label htmlFor="pl-notes" className="mb-1 block text-sm font-medium">
          Anything we should know?
        </Label>
        <Textarea
          id="pl-notes"
          value={form.notes}
          onChange={(e) => update("notes")(e.target.value)}
          placeholder="Ceiling type, room details, other work you want done, etc."
          rows={3}
        />
      </div>

      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" disabled={!canSubmit} className="w-full py-6 text-base font-semibold">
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
        No obligation. We will never share your info.
      </p>
    </form>
  )
}
