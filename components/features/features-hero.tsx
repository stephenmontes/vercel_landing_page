"use client"

import { motion } from "framer-motion"

export function FeaturesHero() {
  return (
    <section className="grain-overlay relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary">
            All Features
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 font-serif text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          Everything you need to{" "}
          <span className="text-secondary">sell smarter</span> on Etsy
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-lg text-muted-foreground text-pretty sm:text-xl"
        >
          From AI-powered listing creation to analytics and inventory management,
          ListSmarter gives you all the tools to grow your Etsy business.
        </motion.p>
      </div>

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-1/2 right-0 h-[600px] w-[600px] rounded-full bg-secondary/5 blur-3xl" />
      </div>
    </section>
  )
}
