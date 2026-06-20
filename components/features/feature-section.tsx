"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import Image from "next/image"

interface FeatureSectionProps {
  feature: {
    id: string
    icon: LucideIcon
    title: string
    description: string
    bullets: string[]
    screenshot: string
  }
  index: number
}

export function FeatureSection({ feature, index }: FeatureSectionProps) {
  const isReversed = index % 2 === 1
  const Icon = feature.icon

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${
            isReversed ? "lg:grid-flow-dense" : ""
          }`}
        >
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: isReversed ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className={isReversed ? "lg:col-start-2" : ""}
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
              <Icon className="h-6 w-6 text-primary" />
            </div>

            <h2 className="mb-4 font-serif text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              {feature.title}
            </h2>

            <p className="mb-6 text-lg text-muted-foreground text-pretty">
              {feature.description}
            </p>

            <ul className="space-y-3">
              {feature.bullets.map((bullet, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary/10">
                    <span className="h-2 w-2 rounded-full bg-secondary" />
                  </span>
                  <span className="text-muted-foreground">{bullet}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Screenshot */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotateY: isReversed ? 10 : -10 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className={`flex justify-center ${
              isReversed ? "lg:col-start-1 lg:justify-start" : "lg:justify-end"
            }`}
            style={{ perspective: "1000px" }}
          >
            <div className="relative w-[240px] sm:w-[280px]">
              {/* Glow effect */}
              <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-primary/10 blur-3xl" />
              
              <div className="relative" style={{ aspectRatio: "9/19.5" }}>
                <Image
                  src={feature.screenshot}
                  alt={feature.title}
                  fill
                  className="object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
