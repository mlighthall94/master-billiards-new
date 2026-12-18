import { Star } from "lucide-react"
import type { GoogleReviewsData } from "@/lib/google-reviews"

/**
 * Shows only reviews returned live by Google. If the live feed is unavailable
 * the section is omitted rather than showing placeholder testimonials.
 */
export function AdReviews({ data }: { data: GoogleReviewsData }) {
  if (!data.isLive) return null

  const reviews = data.reviews.filter((r) => r.rating >= 4 && r.text.trim().length > 0).slice(0, 3)
  if (reviews.length === 0) return null

  return (
    <section className="px-4 py-12 lg:px-8 lg:py-20" aria-labelledby="ad-reviews-heading">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 id="ad-reviews-heading" className="text-2xl font-bold text-foreground text-balance lg:text-4xl">
            What customers say
          </h2>
          <p className="mt-2 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span className="flex gap-0.5" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
            </span>
            <span>
              {data.rating.toFixed(1)} on Google
              {data.totalRatings > 0 ? ` from ${data.totalRatings} reviews` : ""}
            </span>
          </p>
        </div>

        <ul className="mt-8 grid gap-4 lg:grid-cols-3 lg:gap-6">
          {reviews.map((review) => (
            <li key={`${review.name}-${review.location}`} className="flex flex-col rounded-xl border border-border bg-card p-6">
              <div className="flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-base leading-relaxed text-foreground line-clamp-6">
                {review.text}
              </blockquote>
              <p className="mt-4 text-sm font-medium text-foreground">{review.name}</p>
              <p className="text-xs text-muted-foreground">Google review · {review.location}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
