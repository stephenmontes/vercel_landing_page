"use client"

import { motion } from "framer-motion"

export function FeaturesCTA() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grain-overlay relative overflow-hidden rounded-3xl bg-foreground p-8 text-center text-background sm:p-12 lg:p-16"
        >
          <h2 className="mb-4 font-serif text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Start your first listing free
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-lg opacity-80">
            Save hours every week with AI-powered listings. Get notified when
            we launch.
          </p>

          {/* App Store Badges */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* App Store Badge */}
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-xl bg-background px-5 py-3 text-foreground transition-transform hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div className="text-left">
                <div className="text-xs opacity-80">Coming soon to</div>
                <div className="text-sm font-semibold">App Store</div>
              </div>
            </a>

            {/* Google Play Badge */}
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-xl bg-background px-5 py-3 text-foreground transition-transform hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
                <path d="M3 20.5v-17c0-.83.67-1.5 1.5-1.5.39 0 .74.15 1.01.39l11.99 8.5a1.5 1.5 0 010 2.46l-12 8.5c-.27.24-.62.39-1.01.39-.83 0-1.5-.67-1.5-1.5l.01-.24z" />
              </svg>
              <div className="text-left">
                <div className="text-xs opacity-80">Coming soon to</div>
                <div className="text-sm font-semibold">Google Play</div>
              </div>
            </a>
          </div>

          {/* Background decoration */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-1/2 left-1/4 h-[400px] w-[400px] rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -bottom-1/2 right-1/4 h-[400px] w-[400px] rounded-full bg-secondary/20 blur-3xl" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

