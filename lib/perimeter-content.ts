import type { LucideIcon } from "lucide-react"
import { Sun, SlidersHorizontal, Timer, Ruler, Hammer, Zap } from "lucide-react"

export const PERIMETER_LOGO = "/images/brands/perimeter-lights.png"
export const PERIMETER_PATH = "/perimeter-lights"

export interface PerimeterFeature {
  icon: LucideIcon
  title: string
  body: string
}

export const perimeterFeatures: PerimeterFeature[] = [
  {
    icon: Sun,
    title: "Even, glare-free light",
    body: "A full rectangle of LED surrounds the playing surface, so there are no hot spots, no shadows from your stroke, and no harsh glare off the cloth.",
  },
  {
    icon: SlidersHorizontal,
    title: "Dimmable with a remote",
    body: "Set the mood from a match-night glow to full tournament brightness. Dimming runs from the included remote.",
  },
  {
    icon: Timer,
    title: "50,000-hour LED life",
    body: "Built with long-life LEDs in a slim aluminum housing, so it looks sharp and keeps performing for years.",
  },
  {
    icon: Zap,
    title: "True-color 5,500K light",
    body: "Bright, clean daylight-white light with a CRI of 85+ keeps your cloth color and ball colors accurate.",
  },
  {
    icon: Ruler,
    title: "Adjustable suspension",
    body: "Adjustable cables let us dial in the ideal height over your table, typically 45\u201360 in above the cloth.",
  },
  {
    icon: Hammer,
    title: "Installed by pros",
    body: "We hang it level, set the height, and walk you through the remote, so it is ready to enjoy right away.",
  },
]

export interface PerimeterSize {
  size: string
  label: string
  watts: string
  lumens: string
}

export const perimeterSizes: PerimeterSize[] = [
  { size: "7ft", label: "For 7ft tables", watts: "154W", lumens: "13,800 lm" },
  { size: "8ft", label: "For 8ft tables", watts: "173W", lumens: "15,500 lm" },
  { size: "9ft", label: "For 9ft tables", watts: "190W", lumens: "17,000 lm" },
]

export const perimeterSharedSpecs = [
  { label: "Color temperature", value: "5,500K" },
  { label: "Color rendering", value: "CRI 85+" },
  { label: "LED lifespan", value: "50,000 hrs" },
  { label: "Input voltage", value: "100\u2013277V" },
  { label: "Mount height", value: "75\u201390 in from floor" },
  { label: "Control", value: "Dimmable remote" },
]

export const installSteps = [
  {
    title: "Tell us about your room",
    body: "Send your table size, ceiling type, and a photo of the space. We confirm the right size and answer your questions.",
  },
  {
    title: "Free quote",
    body: "You get a clear price for the light and installation, with no pressure and nothing hidden.",
  },
  {
    title: "We install it",
    body: "We hang the light centered and level over your table, set the cable height, and connect power.",
  },
  {
    title: "Walkthrough",
    body: "We pair the remote, show you the dimming, and leave your game room looking as good as it plays.",
  },
]

export interface PerimeterMedia {
  type: "image" | "video"
  src: string
  alt: string
  caption: string
  /** "wide" spans the full gallery width (landscape); "tall" sits two-up (portrait). Defaults to "tall". */
  layout?: "wide" | "tall"
  /** Optional still frame shown before a video plays. */
  poster?: string
}

/**
 * Real Perimeter Lights jobs. To add a video, drop the file in
 * /public/videos/perimeter and add an entry with type "video".
 */
export const perimeterMedia: PerimeterMedia[] = [
  {
    type: "image",
    src: "/images/hero-2.jpg",
    alt: "Two pool tables in a dim game room lit by two glowing rectangular Perimeter LED lights",
    caption: "Two-table game room, lit and ready for match night",
    layout: "wide",
  },
  {
    type: "image",
    src: "/images/perimeter/basement-install.png",
    alt: "Basement game room with a blue-cloth pool table under a rectangular black-framed Perimeter LED light",
    caption: "Basement game room, light hung level over the table",
  },
  {
    type: "image",
    src: "/images/perimeter/game-room-install.png",
    alt: "Player lining up a shot on a light-blue pool table beneath rectangular Perimeter LED lights",
    caption: "Even, glare-free light from rail to rail",
  },
  {
    type: "image",
    src: "/images/perimeter/basement-oak-install.webp",
    alt: "Oak pool table with royal blue cloth in a basement game room beneath a rectangular black-framed Perimeter LED light",
    caption: "Oak table, royal blue cloth, and a perfectly even glow",
    layout: "wide",
  },
]

export const perimeterFaqs = [
  {
    q: "Which size light do I need?",
    a: "Perimeter lights are sized to match your table: 7ft, 8ft, or 9ft. Tell us your table size in the form and we will confirm the right fit. Have a larger table or more than one? Let us know and we will confirm availability.",
  },
  {
    q: "Is the light dimmable?",
    a: "Yes. Dimming is controlled with the included remote, so you can go from a relaxed glow to full brightness without touching a wall switch.",
  },
  {
    q: "How high should the light hang?",
    a: "The recommended height is about 75\u201390 inches from the floor, or 45\u201360 inches above the cloth. We set it for your ceiling and table during installation.",
  },
  {
    q: "Do you only install lights over tables you sell?",
    a: "No. We install Perimeter lights over any pool table, whether it came from us, a showroom, or a previous owner.",
  },
  {
    q: "Can you bundle the light with other table work?",
    a: "Absolutely. Many customers pair a new light with a re-felt, a move, or a full setup. Mention it in the form and we will quote it together.",
  },
  {
    q: "Where do you install?",
    a: "We install throughout New Hampshire and Massachusetts, and travel across New England for the right job.",
  },
]
