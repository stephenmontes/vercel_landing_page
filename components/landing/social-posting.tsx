"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Instagram, Twitter, Youtube, Share2, Sparkles, Hash } from "lucide-react"

const platforms = [
  { name: "Instagram", icon: Instagram, color: "bg-gradient-to-br from-purple-500 to-pink-500" },
  { name: "TikTok", icon: Share2, color: "bg-foreground" },
  { name: "Pinterest", icon: Share2, color: "bg-red-500" },
  { name: "Facebook", icon: Share2, color: "bg-blue-600" },
  { name: "X", icon: Twitter, color: "bg-foreground" },
  { name: "YouTube Shorts", icon: Youtube, color: "bg-red-600" },
]

const features = [
  {
    icon: Share2,
    title: "One-tap posts for every platform",
    description: "Instagram, TikTok, Pinterest, Facebook, X, YouTube Shorts",
  },
  {
    icon: Sparkles,
    title: "AI captions tuned per platform",
    description: "On-brand messaging with optimized hashtags",
  },
  {
    icon: Hash,
    title: "Lifestyle photo generator",
    description: "Create variations and lifestyle shots from your product",
  },
  {
    icon: Twitter,
    title: "Tweet & YouTube Short scripts",
    description: "Schedule-ready copy you can paste anywhere",
  },
]

export function SocialPosting() {
  return (
    <section className="bg-muted/30 py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Phone Mockup - Left side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="order-2 flex justify-center lg:order-1"
          >
            <div className="relative">
              {/* Main phone */}
              <div className="relative w-[240px] sm:w-[260px]">
                <div className="rounded-[2.8rem] bg-[#1a1a1a] p-[3px] shadow-2xl ring-1 ring-white/10">
                  <div className="rounded-[2.7rem] bg-[#0a0a0a] p-1.5">
                    <div
                      className="relative overflow-hidden rounded-[2.4rem] bg-card"
                      style={{ aspectRatio: "9/19.5" }}
                    >
                      <Image
                        src="/screenshots/social-post.jpg"
                        alt="Social post composer"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating platform badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: 20 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute -right-8 top-1/4 rounded-xl bg-card p-3 shadow-lg ring-1 ring-border"
              >
                <div className="flex gap-2">
                  {platforms.slice(0, 3).map((platform) => (
                    <div
                      key={platform.name}
                      className={`flex h-8 w-8 items-center justify-center rounded-full ${platform.color} text-white`}
                    >
                      <platform.icon className="h-4 w-4" />
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: -20 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -left-8 bottom-1/3 rounded-xl bg-card p-3 shadow-lg ring-1 ring-border"
              >
                <div className="flex gap-2">
                  {platforms.slice(3, 6).map((platform) => (
                    <div
                      key={platform.name}
                      className={`flex h-8 w-8 items-center justify-center rounded-full ${platform.color} text-white`}
                    >
                      <platform.icon className="h-4 w-4" />
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content - Right side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="order-1 lg:order-2"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary">
              <Sparkles className="h-4 w-4" />
              New Feature
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              Post once, everywhere.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Social posting built right in. Generate platform-ready content for
              every major social network from a single product photo.
            </p>

            {/* Feature list */}
            <div className="mt-8 grid gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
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
