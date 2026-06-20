"use client"

import { motion } from "framer-motion"
import { Sparkles, TrendingUp, Printer, Palette, Building2, ShoppingBag } from "lucide-react"

const audiences = [
  {
    icon: Sparkles,
    title: "New Sellers",
    description:
      "Just getting started? Skip the learning curve. AI handles SEO, tags, and descriptions so you can focus on making great products.",
  },
  {
    icon: TrendingUp,
    title: "Scaling Sellers",
    description:
      "Listing 10+ products a week? Save hours with templates, bulk generation, and one-tap publishing across all your shops.",
  },
  {
    icon: Printer,
    title: "Print-on-Demand Shops",
    description:
      "Upload designs and get instant listings. Perfect for POD sellers who need to list fast and iterate often.",
  },
  {
    icon: Palette,
    title: "Artisans & Makers",
    description:
      "Your craft deserves great copy. AI captures what makes your handmade items special while optimizing for Etsy search.",
  },
  {
    icon: ShoppingBag,
    title: "Vintage & Thrift Resellers",
    description:
      "Describe one-of-a-kind finds fast. AI captures what makes each piece unique while you keep sourcing.",
  },
  {
    icon: Building2,
    title: "Agencies & VAs",
    description:
      "Manage multiple client shops from one account. Separate profiles, templates, and analytics per shop.",
  },
]

export function Audience() {
  return (
    <section className="py-20 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-sm font-medium text-secondary">
            Built for You
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Who It&apos;s For
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Whether you&apos;re listing your first product or managing multiple shops, 
            ListSmarter scales with your business.
          </p>
        </motion.div>

        {/* Audience Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((audience, index) => (
            <motion.div
              key={audience.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <audience.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold">
                {audience.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {audience.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
