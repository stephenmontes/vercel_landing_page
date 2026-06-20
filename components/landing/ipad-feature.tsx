"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Tablet, Monitor, Smartphone } from "lucide-react"

const devices = [
  {
    icon: Smartphone,
    name: "iPhone",
    description: "List on the go",
  },
  {
    icon: Tablet,
    name: "iPad",
    description: "More space to create",
  },
  {
    icon: Monitor,
    name: "Mac (Coming Soon)",
    description: "Full desktop power",
  },
]

export function iPadFeature() {
  return (
    <section className="relative overflow-hidden bg-muted/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-secondary">
              Works on all your devices
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              More screen,{" "}
              <span className="text-primary">more productivity</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              ListSmarter is optimized for iPad, giving you more room to write descriptions, 
              compare listings, and manage multiple shops side by side. Perfect for power sellers 
              who want the comfort of a larger screen without being tied to a desk.
            </p>

            {/* Device Pills */}
            <div className="mt-8 flex flex-wrap gap-4">
              {devices.map((device) => (
                <div
                  key={device.name}
                  className="flex items-center gap-3 rounded-full bg-card px-4 py-2 shadow-sm ring-1 ring-border"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <device.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">{device.name}</div>
                    <div className="text-xs text-muted-foreground">{device.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* iPad Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-xl">
              {/* Shadow/Glow effect */}
              <div className="absolute -inset-4 rounded-3xl bg-primary/5 blur-2xl" />
              
              <Image
                src="/screenshots/ipad.png"
                alt="ListSmarter on iPad"
                width={800}
                height={600}
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
