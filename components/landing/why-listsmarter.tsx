"use client"

import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

const features = [
  "Generate full Etsy shop setup content",
  "Write listing titles & descriptions",
  "Create 13 Etsy tags per listing",
  "Reuse shipping, copyright & care snippets",
  "Plan product photos with shot lists",
  "Generate AI lifestyle image prompts",
  "Post to social media in one tap",
  "Track competitor shops in your niche",
  "Learn from weekly Etsy tutorials",
  "Keep brand voice consistent everywhere",
]

export function WhyListSmarter() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          {/* Left side - Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-semibold tracking-widest text-secondary uppercase">
              Why ListSmarter
            </p>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              Everything you need to write listings that buyers actually click.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground text-pretty">
              From your shop&apos;s voice to your 13th tag, ListSmarter keeps every 
              listing on-brand and SEO-friendly — without staring at a blank page.
            </p>
          </motion.div>

          {/* Right side - Feature grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid gap-3 sm:grid-cols-2"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                className="flex items-start gap-3 rounded-xl bg-accent/50 p-4"
              >
                <div className="flex-shrink-0">
                  <Sparkles className="h-5 w-5 text-secondary" />
                </div>
                <span className="text-sm font-medium text-foreground">
                  {feature}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
