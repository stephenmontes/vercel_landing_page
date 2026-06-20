"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Check, Sparkles, Star, Zap, Crown, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Free",
    tagline: "Try it out",
    monthlyPrice: 0,
    yearlyPrice: 0,
    fairUse: "3 listings · 5 watermarked photos / month",
    cta: "Get started",
    icon: Sparkles,
    iconBg: "bg-muted",
    iconColor: "text-primary",
    popular: false,
    bestValue: false,
  },
  {
    name: "Starter",
    tagline: "Casual sellers",
    monthlyPrice: 9.99,
    yearlyPrice: 96,
    fairUse: "30 listings · 30 lifestyle photos / month",
    cta: "Start Starter",
    icon: Star,
    iconBg: "bg-primary",
    iconColor: "text-primary-foreground",
    popular: false,
    bestValue: false,
  },
  {
    name: "Pro",
    tagline: "Growing shops",
    monthlyPrice: 19.99,
    yearlyPrice: 192,
    fairUse: "200 listings · 150 lifestyle photos / month",
    cta: "Start Pro",
    icon: Zap,
    iconBg: "bg-secondary",
    iconColor: "text-secondary-foreground",
    popular: true,
    bestValue: false,
  },
  {
    name: "Power Builder",
    tagline: "Multi-brand operators",
    monthlyPrice: 39.99,
    yearlyPrice: 384,
    fairUse: "500 listings · 400 lifestyle photos / month",
    cta: "Go Power",
    icon: Crown,
    iconBg: "bg-[#B8B5A8]",
    iconColor: "text-foreground",
    popular: false,
    bestValue: true,
  },
]

const comparisonSections = [
  {
    name: "LISTINGS",
    features: [
      { name: "AI listings / month", free: "3", starter: "30", pro: "200", power: "500" },
      { name: "Variations / listing", free: "0", starter: "5", pro: "15", power: "30" },
      { name: "Reusable templates", free: "Basic", starter: true, pro: true, power: true },
      { name: "Variations generator", free: false, starter: true, pro: true, power: true },
      { name: "Etsy section defaults", free: true, starter: true, pro: true, power: true },
    ],
  },
  {
    name: "SHOP PROFILES",
    features: [
      { name: "Shop profiles", free: "1", starter: "1", pro: "3", power: "Unlimited" },
      { name: "Per-shop voice & assets", free: false, starter: false, pro: true, power: true },
    ],
  },
  {
    name: "AI PHOTOS",
    features: [
      { name: "Lifestyle photos / month", free: "5 watermarked", starter: "30", pro: "150", power: "400" },
      { name: "Photo edits / month", free: "5", starter: "50", pro: "250", power: "600" },
      { name: "Priority queue", free: false, starter: false, pro: true, power: "Highest" },
      { name: "Highest-res output", free: false, starter: false, pro: true, power: true },
      { name: "Top-up packs available", free: false, starter: "$5 / 30 photos", pro: "$5 / 30 photos", power: "$5 / 30 photos" },
    ],
  },
  {
    name: "SOCIAL POSTING",
    features: [
      { name: "Social posts / month", free: "0", starter: "30", pro: "200", power: "600" },
      { name: "Captions (IG/TikTok/Pinterest/X/FB)", free: false, starter: "Basic", pro: true, power: true },
      { name: "Hashtag packs", free: false, starter: true, pro: true, power: true },
      { name: "Tweet thread generator", free: false, starter: false, pro: true, power: true },
      { name: "YouTube title / description / tags", free: false, starter: false, pro: true, power: true },
      { name: "Paid ad post generator", free: false, starter: false, pro: false, power: true },
    ],
  },
  {
    name: "ANALYTICS",
    features: [
      { name: "Insights dashboard", free: false, starter: true, pro: true, power: true },
      { name: "Competitor tracking", free: false, starter: false, pro: false, power: true },
    ],
  },
  {
    name: "SUPPORT",
    features: [
      { name: "Community support", free: true, starter: true, pro: true, power: true },
      { name: "Priority support", free: false, starter: false, pro: false, power: true },
      { name: "Early access features", free: false, starter: false, pro: false, power: true },
    ],
  },
]

function FeatureValue({ value }: { value: boolean | string }) {
  if (value === true) {
    return <Check className="h-5 w-5 text-primary" />
  }
  if (value === false) {
    return <span className="text-muted-foreground/50">—</span>
  }
  return <span className="text-sm">{value}</span>
}

export function Pricing() {
  const [isYearly, setIsYearly] = React.useState(false)

  return (
    <section id="pricing" className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Pricing</span>
          <h2 className="mt-3 font-serif text-4xl font-bold tracking-tight sm:text-5xl">
            Pick your plan.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Start free. Upgrade when your shop grows. Cancel anytime.
          </p>
        </motion.div>

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 flex items-center justify-center"
        >
          <div className="inline-flex items-center rounded-full border border-border bg-card p-1">
            <button
              onClick={() => setIsYearly(false)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-all",
                !isYearly
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-all",
                isYearly
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Annual · save 20%
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {plans.map((plan) => {
            const Icon = plan.icon
            return (
              <div
                key={plan.name}
                className={cn(
                  "relative rounded-2xl border bg-card p-6",
                  plan.popular
                    ? "border-primary ring-1 ring-primary"
                    : "border-border"
                )}
              >
                {/* Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 right-4">
                    <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                      Most popular
                    </span>
                  </div>
                )}
                {plan.bestValue && (
                  <div className="absolute -top-3 right-4">
                    <span className="rounded-full bg-[#B8B5A8] px-3 py-1 text-xs font-medium text-foreground">
                      Best value
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div className={cn("inline-flex h-12 w-12 items-center justify-center rounded-xl", plan.iconBg)}>
                  <Icon className={cn("h-6 w-6", plan.iconColor)} />
                </div>

                {/* Plan Name & Tagline */}
                <h3 className="mt-4 font-serif text-xl font-bold">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.tagline}</p>

                {/* Price */}
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">
                    ${isYearly ? plan.yearlyPrice : plan.monthlyPrice === 0 ? "0" : plan.monthlyPrice.toFixed(2)}
                  </span>
                  <span className="text-muted-foreground">/ {isYearly ? "yr" : "mo"}</span>
                </div>

                {/* Fair Use */}
                <p className="mt-3 text-sm text-muted-foreground">
                  <span className="font-medium text-secondary">Fair use:</span> {plan.fairUse}
                </p>

                {/* CTA Button */}
                <Button
                  className={cn(
                    "mt-6 w-full rounded-full",
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-[#E8E4DC] text-foreground hover:bg-[#DCD8D0]"
                  )}
                  asChild
                >
                  <Link href="#">{plan.cta}</Link>
                </Button>
              </div>
            )
          })}
        </motion.div>

        {/* Free Pro Trial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-16 rounded-2xl border border-primary/20 bg-primary/5 p-6 sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary">
              <Gift className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="font-serif text-xl font-bold sm:text-2xl">
                4-Day Free Pro Trial
              </h3>
              <p className="mt-2 text-muted-foreground">
                Every new user gets a 4-day Pro trial that starts automatically on first launch. 
                Experience all Pro features before deciding.
              </p>
              
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl bg-card p-4 border border-border">
                  <p className="text-2xl font-bold text-primary">20</p>
                  <p className="text-sm text-muted-foreground">Photo edits</p>
                </div>
                <div className="rounded-xl bg-card p-4 border border-border">
                  <p className="text-2xl font-bold text-primary">20</p>
                  <p className="text-sm text-muted-foreground">Lifestyle photo edits</p>
                </div>
                <div className="rounded-xl bg-card p-4 border border-border">
                  <p className="text-2xl font-bold text-primary">2</p>
                  <p className="text-sm text-muted-foreground">Video creations</p>
                </div>
                <div className="rounded-xl bg-card p-4 border border-border">
                  <p className="text-2xl font-bold text-primary">1</p>
                  <p className="text-sm text-muted-foreground">Video per listing</p>
                </div>
              </div>

              <p className="mt-4 text-sm text-muted-foreground">
                After the trial ends, you&apos;ll automatically move to the free Starter plan unless you subscribe. 
                No credit card required to start.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-24"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Compare Plans</span>
          <h3 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Every feature, side-by-side.
          </h3>

          {/* Desktop Table */}
          <div className="mt-10 hidden lg:block overflow-x-auto">
            <div className="rounded-xl border border-border bg-muted/30 overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-5 border-b border-border bg-muted/50">
                <div className="p-4 text-sm font-medium text-muted-foreground">Features</div>
                <div className="p-4 text-center text-sm font-semibold">Free</div>
                <div className="p-4 text-center text-sm font-semibold">Starter</div>
                <div className="p-4 text-center text-sm font-semibold">Pro</div>
                <div className="p-4 text-center text-sm font-semibold">Power Builder</div>
              </div>

              {/* Feature Sections */}
              {comparisonSections.map((section) => (
                <React.Fragment key={section.name}>
                  {/* Section Header */}
                  <div className="grid grid-cols-5 border-b border-border bg-muted/20">
                    <div className="col-span-5 p-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                        {section.name}
                      </span>
                    </div>
                  </div>
                  {/* Section Features */}
                  {section.features.map((feature, index) => (
                    <div
                      key={feature.name}
                      className={cn(
                        "grid grid-cols-5",
                        index !== section.features.length - 1 && "border-b border-border/50"
                      )}
                    >
                      <div className="p-4 text-sm">{feature.name}</div>
                      <div className="flex items-center justify-center p-4">
                        <FeatureValue value={feature.free} />
                      </div>
                      <div className="flex items-center justify-center p-4">
                        <FeatureValue value={feature.starter} />
                      </div>
                      <div className="flex items-center justify-center p-4">
                        <FeatureValue value={feature.pro} />
                      </div>
                      <div className="flex items-center justify-center p-4">
                        <FeatureValue value={feature.power} />
                      </div>
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Mobile Comparison - Accordion style would be better but keeping it simple */}
          <div className="mt-10 lg:hidden space-y-6">
            {comparisonSections.map((section) => (
              <div key={section.name} className="rounded-xl border border-border bg-card overflow-hidden">
                <div className="bg-muted/30 p-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                    {section.name}
                  </span>
                </div>
                {section.features.map((feature) => (
                  <div key={feature.name} className="border-t border-border p-4">
                    <p className="text-sm font-medium mb-3">{feature.name}</p>
                    <div className="grid grid-cols-4 gap-2 text-center text-xs">
                      <div>
                        <p className="text-muted-foreground mb-1">Free</p>
                        <FeatureValue value={feature.free} />
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Starter</p>
                        <FeatureValue value={feature.starter} />
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Pro</p>
                        <FeatureValue value={feature.pro} />
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Power</p>
                        <FeatureValue value={feature.power} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Disclaimer */}
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Prices in USD. Taxes may apply. ListSmarter is not affiliated with Etsy.
          </p>
        </motion.div>

        {/* Fair Use Policy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 rounded-2xl border border-border bg-card p-8"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Fair Use Policy</span>
          <h3 className="mt-3 font-serif text-2xl font-bold tracking-tight sm:text-3xl">
            Generous limits, designed for real shops.
          </h3>
          <p className="mt-4 text-muted-foreground max-w-3xl">
            Every plan includes a monthly quota that fits typical seller workflows. AI photos and listings are the most 
            expensive things we generate, so they reset on the 1st of each month and don&apos;t roll over. If you hit your 
            cap mid-month, you can buy a top-up pack ($5 for 30 lifestyle photos, $5 for 50 listings) or upgrade — no 
            hard stops, no surprise charges.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm">Quotas reset monthly, not daily.</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm">Captions, tags & SEO copy are unlimited.</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm">Top-up packs available on every paid plan.</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm">Excessive automated/bulk use may be rate-limited.</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
