"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { BarChart3, TrendingUp, Bell, Eye } from "lucide-react"

const insights = [
  {
    icon: BarChart3,
    title: "Analytics dashboard",
    description: "Track views, favorites, and conversions across all shops",
  },
  {
    icon: Bell,
    title: "Daily insight messages",
    description: "AI-powered tips delivered to your inbox each morning",
  },
  {
    icon: Eye,
    title: "Competitor signals",
    description: "See what's trending in your niche (Studio plan)",
  },
  {
    icon: TrendingUp,
    title: "Performance trends",
    description: "Understand what's working and double down",
  },
]

export function AnalyticsSection() {
  return (
    <section className="bg-muted/30 py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="order-2 flex justify-center lg:order-1"
          >
            <div className="relative">
              <div className="relative w-[240px] sm:w-[260px]">
                <div className="rounded-[2.8rem] bg-[#1a1a1a] p-[3px] shadow-2xl ring-1 ring-white/10">
                  <div className="rounded-[2.7rem] bg-[#0a0a0a] p-1.5">
                    <div
                      className="relative overflow-hidden rounded-[2.4rem] bg-card"
                      style={{ aspectRatio: "9/19.5" }}
                    >
                      <Image
                        src="/screenshots/analytics.jpg"
                        alt="Analytics dashboard"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating insight card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -right-12 bottom-1/4 rounded-xl bg-card p-4 shadow-lg ring-1 ring-border"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/10">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">This week</p>
                    <p className="font-semibold text-green-600">+24% views</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="order-1 lg:order-2"
          >
            <span className="text-sm font-medium text-secondary">
              Actionable Insights
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              Insights that actually move sales
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Stop guessing what works. Get daily insights, track performance
              trends, and understand exactly what drives sales in your shops.
            </p>

            {/* Feature list */}
            <div className="mt-8 grid gap-4">
              {insights.map((insight, index) => (
                <motion.div
                  key={insight.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <insight.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">{insight.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {insight.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
