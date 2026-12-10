import { ZoomableImage } from "@/components/zoomable-image"
import { cn } from "@/lib/utils"
import type { PerimeterMedia } from "@/lib/perimeter-content"

export function PerimeterMediaGallery({ items }: { items: PerimeterMedia[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {items.map((item, index) => {
        const featured = index === 0 && items.length >= 3
        return (
          <li
            key={item.src}
            className={cn("flex flex-col gap-2", featured && "sm:col-span-2 lg:col-span-2 lg:row-span-2")}
          >
            <div
              className={cn(
                "relative w-full overflow-hidden rounded-xl border border-border bg-secondary",
                featured ? "aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1" : "aspect-[4/3]",
              )}
            >
              {item.type === "video" ? (
                <video
                  className="absolute inset-0 h-full w-full object-cover"
                  controls
                  playsInline
                  preload="metadata"
                  poster={item.poster}
                  aria-label={item.alt}
                >
                  <source src={item.src} />
                </video>
              ) : (
                <ZoomableImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes={featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                />
              )}
            </div>
            <p className="text-sm text-muted-foreground">{item.caption}</p>
          </li>
        )
      })}
    </ul>
  )
}
