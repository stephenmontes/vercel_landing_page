"use client"

import { motion } from "framer-motion"
import { ShieldCheck, Clock, Key, Activity } from "lucide-react"
import Image from "next/image"

const complianceFeatures = [
  {
    icon: Activity,
    title: "Daily API Budget",
    description:
      "Etsy allocates 10,000 API calls per day. ListSmarter tracks usage on-device and warns at 80%, automatically blocking further calls when the budget is hit.",
  },
  {
    icon: Clock,
    title: "Cache Freshness Windows",
    description:
      "Listing content is refreshed every 6 hours; other Etsy content every 24 hours, per § 1 of the Etsy API Terms of Use.",
  },
  {
    icon: Key,
    title: "Minimum OAuth Scopes",
    description:
      "We only request the permissions we need: shops_r to show your profile, listings_r to audit listings, and listings_w to create drafts.",
  },
]

export function EtsyCompliance() {
  return (
    <section className="py-16 sm:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left side - Phone mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative w-[240px] sm:w-[280px]">
              {/* Glow effect */}
              <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-forest/10 blur-3xl" />
              
              <div className="relative" style={{ aspectRatio: "9/19.5" }}>
                <Image
                  src="/screenshots/compliance-center.png"
                  alt="Etsy Compliance Center"
                  fill
                  className="object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest/10">
                <ShieldCheck className="h-5 w-5 text-forest" />
              </div>
              <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold text-forest uppercase tracking-wider">
                Etsy API ToU
              </span>
            </div>

            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              Built for Etsy Compliance
            </h2>

            <p className="mt-6 text-lg text-muted-foreground text-pretty">
              ListSmarter strictly adheres to Etsy&apos;s Open API Terms of Use. Every safeguard 
              is built in by default — from API rate limits to data freshness requirements — so 
              your shop stays in good standing while you focus on creating and selling.
            </p>

            <div className="mt-8 space-y-6">
              {complianceFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/20">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="mt-8 rounded-xl bg-forest/5 border border-forest/10 p-4"
            >
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Your data, your control.</span>{" "}
                ListSmarter never stores your Etsy credentials. We use secure OAuth authentication 
                and only access the minimum permissions needed to help you create better listings.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
