"use client"

import { motion } from "framer-motion"
import { Store, Palette, FileText, Layers, Check } from "lucide-react"

const features = [
  {
    icon: Store,
    title: "Multiple shop profiles",
    description: "Manage all your Etsy shops from one place",
  },
  {
    icon: Palette,
    title: "Per-shop voice",
    description: "Unique brand voice and tone for each shop",
  },
  {
    icon: FileText,
    title: "Reusable assets",
    description: "Size charts, care cards, and policy templates",
  },
  {
    icon: Layers,
    title: "Template defaults",
    description: "Save time with pre-filled listing templates",
  },
]

const shops = [
  { name: "Ceramic Studio", color: "bg-primary", items: "234 listings" },
  { name: "Vintage Finds", color: "bg-secondary", items: "89 listings" },
  { name: "Home & Living", color: "bg-muted-foreground", items: "156 listings" },
]

export function MultiShop() {
  return (
    <section className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-medium text-secondary">
              Multi-Shop Support
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              Run every shop you sell under
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Whether you have one shop or ten, ListSmarter keeps everything
              organized with dedicated profiles, brand voices, and reusable
              assets for each.
            </p>

            {/* Feature grid */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-medium">{feature.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Shop Cards Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Stacked shop cards */}
              {shops.map((shop, index) => (
                <motion.div
                  key={shop.name}
                  initial={{ opacity: 0, y: 20, rotate: 0 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    rotate: index === 0 ? -3 : index === 2 ? 3 : 0,
                  }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className={`relative rounded-2xl border border-border bg-card p-6 shadow-lg ${
                    index === 1
                      ? "z-10"
                      : index === 0
                      ? "absolute -left-4 top-4 z-0"
                      : "absolute -right-4 top-4 z-0"
                  }`}
                  style={{
                    transform:
                      index === 0
                        ? "rotate(-3deg)"
                        : index === 2
                        ? "rotate(3deg)"
                        : "none",
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${shop.color} text-white`}
                    >
                      <Store className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-serif font-semibold">{shop.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {shop.items}
                      </p>
                    </div>
                  </div>

                  {index === 1 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        <Check className="h-3 w-3" />
                        Voice configured
                      </span>
                      <span className="flex items-center gap-1 rounded-full bg-secondary/10 px-3 py-1 text-xs font-medium text-secondary">
                        <Check className="h-3 w-3" />
                        Templates ready
                      </span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
