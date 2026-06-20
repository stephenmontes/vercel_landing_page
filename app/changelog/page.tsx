import { Navigation } from "@/components/landing/navigation"
import { Footer } from "@/components/landing/footer"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Changelog - ListSmarter",
  description: "See what's new in ListSmarter. Latest updates, features, and improvements.",
}

const changelog = [
  {
    version: "v1.7",
    date: "May 2026",
    title: "Multi-shop analytics",
    description:
      "Track performance across all your shops in one dashboard. See which listings are performing best, compare trends, and get unified daily insights.",
    features: [
      "Unified analytics dashboard for all shops",
      "Cross-shop performance comparison",
      "Daily insight messages across all shops",
      "Export analytics reports",
    ],
  },
  {
    version: "v1.6",
    date: "April 2026",
    title: "Tweet & YouTube generators",
    description:
      "Expand your social presence with AI-generated tweets and YouTube Short scripts. Perfect for promoting your products across more platforms.",
    features: [
      "AI-powered tweet composer",
      "YouTube Short script generator",
      "Thread generator for long-form content",
      "Optimized hashtags per platform",
    ],
  },
  {
    version: "v1.5",
    date: "March 2026",
    title: "Social ad post composer",
    description:
      "Create stunning social media posts in one tap. Generate platform-ready content for Instagram, TikTok, Pinterest, and Facebook.",
    features: [
      "One-tap social post generation",
      "Platform-specific formatting",
      "AI captions with trending hashtags",
      "Lifestyle photo integration",
    ],
  },
  {
    version: "v1.4",
    date: "February 2026",
    title: "Etsy 7-section template defaults",
    description:
      "Save time with template defaults for all 7 Etsy listing sections. Set up once per shop and have every listing pre-filled with your preferences.",
    features: [
      "Template defaults for all Etsy sections",
      "Per-shop configuration",
      "Reusable size charts and care cards",
      "Quick apply from saved templates",
    ],
  },
]

export default function ChangelogPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-medium text-secondary">Changelog</span>
            <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight sm:text-5xl">
              What&apos;s new in ListSmarter
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              All the latest updates, features, and improvements.
            </p>
          </div>

          <div className="mt-16">
            {changelog.map((entry, index) => (
              <div
                key={entry.version}
                className={`relative pb-12 ${
                  index !== changelog.length - 1
                    ? "border-l-2 border-border pl-8"
                    : "pl-8"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-primary bg-background" />

                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                    {entry.version}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {entry.date}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-2xl font-semibold">
                  {entry.title}
                </h2>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  {entry.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {entry.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
