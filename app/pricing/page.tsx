"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Navigation } from "@/components/landing/navigation"
import { Footer } from "@/components/landing/footer"

const plans = [
  {
    name: "Free",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "Great for testing ListSmarter",
    features: [
      "5 listings per month",
      "Basic AI listing generator",
      "Basic photo enhancement",
      "Limited lifestyle image previews",
      "Watermarked exports",
    ],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Starter",
    monthlyPrice: 9.99,
    yearlyPrice: 95.90,
    description: "Best for new or casual Etsy sellers",
    features: [
      "30 listings per month",
      "AI-generated Etsy titles",
      "AI descriptions and tags",
      "Background cleanup",
      "Standard lifestyle image generation",
      "No watermark",
      "Save listing drafts",
    ],
    cta: "Start Starter",
    popular: false,
  },
  {
    name: "Pro",
    monthlyPrice: 19.99,
    yearlyPrice: 191.90,
    description: "Best for active Etsy sellers",
    features: [
      "Unlimited listings",
      "Premium AI lifestyle images",
      "Multiple image variations per product",
      "Advanced Etsy SEO titles, tags, and descriptions",
      "Bulk listing creation",
      "Faster AI processing",
      "Export Etsy-ready content",
    ],
    cta: "Start Pro Trial",
    popular: true,
    badge: "Most Popular",
  },
  {
    name: "Power Seller",
    monthlyPrice: 39.99,
    yearlyPrice: 383.90,
    description: "Best for high-volume Etsy shops",
    features: [
      "Everything in Pro",
      "Multi-shop support",
      "Batch product uploads",
      "High-volume AI image generation",
      "Priority processing",
      "Advanced templates",
      "Priority support",
    ],
    cta: "Start Power Seller",
    popular: false,
  },
]

const faqs = [
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes, you can cancel your subscription at any time. There are no long-term commitments or cancellation fees. Your access will continue until the end of your current billing period.",
  },
  {
    question: "Do I need an Etsy shop to use ListSmarter?",
    answer:
      "No, you don&apos;t need an active Etsy shop to use ListSmarter. You can create and perfect your listings before opening your shop, or use it to prepare content for a future launch.",
  },
  {
    question: "Are AI images included?",
    answer:
      "Yes! All paid plans include AI-generated lifestyle images. The Free plan offers limited previews with watermarks, while Starter and above include full-quality images without watermarks.",
  },
  {
    question: "Can I edit listings before publishing?",
    answer:
      "Absolutely. ListSmarter generates drafts that you can review, edit, and refine before exporting or publishing. You have full control over your final listing content.",
  },
  {
    question: "Is ListSmarter affiliated with Etsy?",
    answer:
      "No, ListSmarter is an independent tool and is not affiliated with, endorsed by, or sponsored by Etsy, Inc. We're a third-party service designed to help Etsy sellers create better listings.",
  },
]

export default function PricingPage() {
  const [isYearly, setIsYearly] = React.useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Simple Pricing for Smarter Etsy Listings
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Create better photos, stronger listings, and save hours every week
              with AI built for Etsy sellers.
            </p>
          </motion.div>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-10 flex items-center justify-center gap-4"
          >
            <span
              className={cn(
                "text-sm font-medium transition-colors",
                !isYearly ? "text-foreground" : "text-muted-foreground"
              )}
            >
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={cn(
                "relative h-7 w-14 rounded-full transition-colors",
                isYearly ? "bg-primary" : "bg-muted"
              )}
              aria-label="Toggle billing period"
            >
              <span
                className={cn(
                  "absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
                  isYearly ? "left-8" : "left-1"
                )}
              />
            </button>
            <span
              className={cn(
                "text-sm font-medium transition-colors",
                isYearly ? "text-foreground" : "text-muted-foreground"
              )}
            >
              Yearly
            </span>
            <span className="rounded-full bg-secondary/10 px-3 py-1 text-xs font-medium text-secondary">
              Save 20%
            </span>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-4">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                className={cn(
                  "relative flex flex-col rounded-2xl border bg-card p-6 lg:p-8",
                  plan.popular
                    ? "border-primary shadow-lg ring-1 ring-primary"
                    : "border-border"
                )}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1 text-xs font-medium text-primary-foreground">
                      <Sparkles className="h-3 w-3" />
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="font-serif text-xl font-semibold">
                    {plan.name}
                  </h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-bold">
                      $
                      {isYearly
                        ? plan.yearlyPrice === 0
                          ? "0"
                          : (plan.yearlyPrice / 12).toFixed(2)
                        : plan.monthlyPrice === 0
                        ? "0"
                        : plan.monthlyPrice.toFixed(2)}
                    </span>
                    <span className="text-muted-foreground">
                      {plan.monthlyPrice === 0 ? "/forever" : "/month"}
                    </span>
                  </div>
                  {isYearly && plan.yearlyPrice > 0 && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      ${plan.yearlyPrice.toFixed(2)} billed annually
                    </p>
                  )}
                  <p className="mt-3 text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </div>

                <ul className="mb-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 shrink-0 text-secondary" />
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-3">
                  <Button
                    className={cn(
                      "w-full rounded-full",
                      plan.popular
                        ? ""
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    )}
                    variant={plan.popular ? "default" : "secondary"}
                    asChild
                  >
                    <Link href="#">{plan.cta}</Link>
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    Cancel anytime. No long-term commitment.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-muted/30 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-muted-foreground">
              Everything you need to know about ListSmarter pricing.
            </p>
          </motion.div>

          <div className="mt-12 space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-xl border border-border bg-card p-6"
              >
                <h3 className="font-semibold">{faq.question}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-primary p-8 text-center text-primary-foreground sm:p-12"
          >
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">
              Create your next Etsy listing in seconds
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg opacity-90">
              Join Etsy sellers who are saving time and creating better listings
              with AI.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="rounded-full bg-white text-primary hover:bg-white/90"
                asChild
              >
                <Link href="#">Start Free Trial</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-white/30 text-white hover:bg-white/10"
                asChild
              >
                <Link href="/features">View Features</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-muted-foreground">
            ListSmarter is an independent tool and is not affiliated with,
            endorsed by, or sponsored by Etsy, Inc.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
