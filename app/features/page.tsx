"use client"

import {
  Sparkles,
  FileText,
  Share2,
  BarChart3,
  MessageSquare,
  ImageIcon,
  Layers,
  Store,
  Home,
  PlayCircle,
  Video,
  ShieldCheck,
} from "lucide-react"
import { Navigation } from "@/components/landing/navigation"
import { Footer } from "@/components/landing/footer"
import { FeaturesHero } from "@/components/features/features-hero"
import { FeatureSection } from "@/components/features/feature-section"
import { FeaturesCTA } from "@/components/features/features-cta"

const features = [
  {
    id: "home-dashboard",
    icon: Home,
    title: "Your AI Listing Dashboard",
    description:
      "Everything you need in one place. See your drafts, listing scores, and quick actions right from the home screen. Get personalized tips and shortcuts to speed up your workflow.",
    bullets: [
      "Quick-access listing builder",
      "At-a-glance stats: drafts, average score, weekly activity",
      "Personalized quick start shortcuts",
      "Daily tips from the Etsy playbook",
    ],
    screenshot: "/screenshots/homepg.png",
  },
  {
    id: "listing-builder",
    icon: Sparkles,
    title: "Create Listings from Photos",
    description:
      "Upload 1-5 product photos and let AI do the rest. Get a complete listing draft with title, description, tags, and all 7 Etsy sections filled in seconds.",
    bullets: [
      "Upload photos or shoot directly from the app",
      "Add optional product video (up to 60s)",
      "AI generates all listing fields automatically",
      "One-tap background removal and editing",
    ],
    screenshot: "/screenshots/listing-builder.png?v=2",
  },
  {
    id: "seo-title",
    icon: FileText,
    title: "SEO-Optimized Titles & Descriptions",
    description:
      "AI-generated titles tuned for Etsy search, plus compelling descriptions that tell your product's story. Get multiple alternatives and pick the one that fits your brand.",
    bullets: [
      "SEO-optimized titles with trending keywords",
      "Multiple title alternatives to choose from",
      "Story-driven descriptions that convert",
      "One-tap to use any alternative",
    ],
    screenshot: "/screenshots/seo-title.png",
  },
  {
    id: "lifestyle-photos",
    icon: ImageIcon,
    title: "AI Lifestyle Photo Generator",
    description:
      "Transform plain product shots into stunning lifestyle images. Describe a scene or pick from presets like 'cozy morning kitchen' and let AI create scroll-stopping visuals.",
    bullets: [
      "Generate from any product photo",
      "Scene presets: kitchen, desk, shelf, outdoor",
      "Create variations with one tap",
      "Add directly to your listing",
    ],
    screenshot: "/screenshots/lifestyle-photos.png",
  },
  {
    id: "social-posting",
    icon: Share2,
    title: "Social Posts in One Tap",
    description:
      "Turn any listing into ready-to-post content for Instagram, TikTok, and more. Auto-generate platform-optimized captions, hashtags, and ad copy.",
    bullets: [
      "Facebook & Instagram feed + stories",
      "TikTok short video ideas",
      "Auto-generated captions and hashtags",
      "Pick or generate lifestyle images for ads",
    ],
    screenshot: "/screenshots/social.png",
  },
  {
    id: "analytics",
    icon: BarChart3,
    title: "Audit & Improve Your Listings",
    description:
      "Drop in any published Etsy URL and get a 0-100 score across title, tags, keywords, attributes, and photos. Plus actionable recommendations to improve each area.",
    bullets: [
      "Live page read and tag-by-tag review",
      "Search page estimate",
      "Concrete edit list with quick fixes",
      "Etsy playbook best practices",
    ],
    screenshot: "/screenshots/analytics.png",
  },

  {
    id: "setup-shop",
    icon: Store,
    title: "Set Up Your Shop with AI",
    description:
      "Let AI build your full shop profile from scratch. Generate your seller assets, recurring descriptions, and saved templates in minutes instead of hours.",
    bullets: [
      "Seller assets: logo, lifestyle shots, size charts",
      "Recurring descriptions: shipping, care, returns",
      "Saved templates for consistent listings",
      "Lock in tone, structure, and tags",
    ],
    screenshot: "/screenshots/setup-shop.png",
  },
  {
    id: "ai-shop-builder",
    icon: MessageSquare,
    title: "AI Shop Builder Chat",
    description:
      "New to Etsy? Chat with AI to set up your shop end-to-end. Describe what you want to sell and get tailored guidance for your niche, aesthetic, and target buyer.",
    bullets: [
      "Guided setup for new and existing sellers",
      "Describe products, materials, sizes, packaging",
      "AI tailors every question to your answers",
      "Edit anything later from your profile",
    ],
    screenshot: "/screenshots/ai-shop-builder.png",
  },
  {
    id: "snippets",
    icon: Layers,
    title: "Reusable Copy Blocks",
    description:
      "Save time with reusable snippets for care instructions, shipping info, brand story, and more. Inject them automatically into every listing that needs them.",
    bullets: [
      "Brand story blocks",
      "Shipping and production times",
      "Care instructions for different materials",
      "Auto-inject into relevant listings",
    ],
    screenshot: "/screenshots/snippets.png",
  },
  {
    id: "tutorials",
    icon: PlayCircle,
    title: "Learn from Top Etsy Creators",
    description:
      "Fresh picks from the best Etsy educators, refreshed every 30 days. Plus step-by-step guides to master every feature in the app.",
    bullets: [
      "Curated YouTube videos from top creators",
      "Weekly updates with trending SEO tips",
      "In-app guides: from first listing to pro",
      "Archive of 9+ past video picks",
    ],
    screenshot: "/screenshots/tutorials.png",
  },
  {
    id: "youtube-videos",
    icon: Video,
    title: "Create YouTube Videos on Your Phone",
    description:
      "Generate YouTube video briefs directly from your listings. Pick a format, set the tone, and get a retention-first script ready to record. Available on Pro plans.",
    bullets: [
      "YouTube Shorts (30-60s vertical) or Long-form (3-7 min)",
      "Tone presets: Energetic, Cozy, Tutorial, Storytelling, Launch, Sale",
      "Fast-paced, retention-first scripts",
      "High confidence scoring for video quality",
    ],
    screenshot: "/screenshots/youtube-videos.png",
  },
  {
    id: "etsy-compliance",
    icon: ShieldCheck,
    title: "Etsy API Compliance Center",
    description:
      "ListSmarter is built to strictly follow Etsy's Open API Terms of Use. Every safeguard ships by default so you can focus on selling, not worrying about policy violations.",
    bullets: [
      "Daily API budget: 10,000 calls/day with 80% warning and auto-blocking",
      "Cache freshness: listings refresh every 6 hours, other content every 24 hours",
      "Minimum OAuth scopes: only shops_r, listings_r, and listings_w permissions",
      "Transparent compliance dashboard to review all policies",
    ],
    screenshot: "/screenshots/compliance-center.png",
  },
]

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <FeaturesHero />

      {/* Feature Sections */}
      <div className="divide-y divide-border/50">
        {features.map((feature, index) => (
          <FeatureSection key={feature.id} feature={feature} index={index} />
        ))}
      </div>

      <FeaturesCTA />
      <Footer />
    </main>
  )
}
