import { Navigation } from "@/components/landing/navigation"
import { Hero } from "@/components/landing/hero"
import { SocialProof } from "@/components/landing/social-proof"
import { WhyListSmarter } from "@/components/landing/why-listsmarter"
import { Features } from "@/components/landing/features"
import { TimeSavings } from "@/components/landing/time-savings"
import { iPadFeature } from "@/components/landing/ipad-feature"
import { EtsyCompliance } from "@/components/landing/etsy-compliance"
import { Audience } from "@/components/landing/audience"
import { Pricing } from "@/components/landing/pricing"
import { FAQ } from "@/components/landing/faq"
import { FinalCTA } from "@/components/landing/final-cta"
import { Footer } from "@/components/landing/footer"

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <SocialProof />
        <WhyListSmarter />
        <Features />
        <TimeSavings />
        <iPadFeature />
        <EtsyCompliance />
        <Audience />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
