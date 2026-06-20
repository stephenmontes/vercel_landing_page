"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

const screens = [
  {
    id: "home",
    title: "Your AI listing dashboard",
    image: "/screenshots/homepg.png",
  },
  {
    id: "listing-builder",
    title: "Create listings from photos",
    image: "/screenshots/listing-builder.png?v=2",
  },
  {
    id: "seo-title",
    title: "SEO-optimized titles & descriptions",
    image: "/screenshots/seo-title.png",
  },
  {
    id: "lifestyle-photos",
    title: "AI lifestyle photo generator",
    image: "/screenshots/lifestyle-photos.png",
  },
  {
    id: "social",
    title: "Social posts in one tap",
    image: "/screenshots/social.png",
  },
  {
    id: "analytics",
    title: "Audit & improve your listings",
    image: "/screenshots/analytics.png",
  },
  {
    id: "competitor",
    title: "Compare with top sellers",
    image: "/screenshots/competitor.png",
  },
  {
    id: "setup-shop",
    title: "Set up your shop with AI",
    image: "/screenshots/setup-shop.png",
  },
  {
    id: "ai-shop-builder",
    title: "AI Shop Builder chat",
    image: "/screenshots/ai-shop-builder.png",
  },
  {
    id: "snippets",
    title: "Reusable copy blocks",
    image: "/screenshots/snippets.png",
  },
  {
    id: "tutorials",
    title: "Learn from top Etsy creators",
    image: "/screenshots/tutorials.png",
  },
  {
    id: "youtube-videos",
    title: "Create YouTube videos on your phone",
    image: "/screenshots/youtube-videos.png",
  },
]

function PhoneCarousel() {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [direction, setDirection] = React.useState(0)

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  }

  const paginate = (newDirection: number) => {
    setDirection(newDirection)
    setCurrentIndex((prev) => {
      let next = prev + newDirection
      if (next < 0) next = screens.length - 1
      if (next >= screens.length) next = 0
      return next
    })
  }

  React.useEffect(() => {
    const timer = setInterval(() => {
      paginate(1)
    }, 4000)
    return () => clearInterval(timer)
  }, [currentIndex])

  return (
    <div className="relative">
      {/* Phone Screenshot - images already include device frame */}
      <div className="relative mx-auto w-[240px] sm:w-[280px]">
        <div
          className="relative overflow-hidden"
          style={{ aspectRatio: "9/19.5" }}
        >
          {/* Screen Content */}
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="absolute inset-0"
            >
              <Image
                src={screens[currentIndex].image}
                alt={screens[currentIndex].title}
                fill
                className="object-contain drop-shadow-2xl"
                priority={currentIndex === 0}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => paginate(-1)}
          className="absolute -left-4 top-1/2 -translate-y-1/2 rounded-full bg-card p-2 shadow-lg ring-1 ring-border transition-transform hover:scale-110 sm:-left-6"
          aria-label="Previous screen"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => paginate(1)}
          className="absolute -right-4 top-1/2 -translate-y-1/2 rounded-full bg-card p-2 shadow-lg ring-1 ring-border transition-transform hover:scale-110 sm:-right-6"
          aria-label="Next screen"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Caption */}
      <motion.p
        key={currentIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 text-center text-sm font-medium text-muted-foreground"
      >
        {screens[currentIndex].title}
      </motion.p>

      {/* Dots Indicator */}
      <div className="mt-3 flex justify-center gap-2">
        {screens.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1)
              setCurrentIndex(index)
            }}
            className={`h-2 w-2 rounded-full transition-all ${
              index === currentIndex
                ? "w-6 bg-primary"
                : "bg-border hover:bg-muted-foreground"
            }`}
            aria-label={`Go to screen ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Content */}
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              List smarter. Sell more.
            </motion.p>

            {/* Forest Green Promotional Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 rounded-2xl bg-forest p-6 text-forest-foreground shadow-lg sm:p-8"
            >
              <h1 className="font-serif text-2xl font-bold tracking-tight text-balance sm:text-3xl lg:text-4xl">
                <span className="text-secondary">ListSmarter:</span>
                <br />
                Create Better Etsy Listings with AI
              </h1>
              <p className="mt-4 text-base text-forest-foreground/90 text-pretty sm:text-lg">
                From product photos to published listings in seconds. ListSmarter 
                generates SEO-optimized titles, tags, descriptions, and even lifestyle 
                mockups so you can list faster and sell more.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap lg:justify-start"
              id="download"
            >
              {/* App Store Badge - iPhone */}
              <div className="relative">
                <a
                  href="#"
                  className="inline-flex items-center gap-3 rounded-xl bg-foreground px-5 py-3 text-background opacity-60 cursor-not-allowed"
                >
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs opacity-80">Download on the</div>
                    <div className="text-sm font-semibold">App Store</div>
                  </div>
                </a>
                <span className="absolute -top-2 -right-2 rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-white">
                  Coming Soon
                </span>
              </div>

              {/* Google Play Badge - Android */}
              <div className="relative">
                <a
                  href="#"
                  className="inline-flex items-center gap-3 rounded-xl bg-foreground px-5 py-3 text-background opacity-60 cursor-not-allowed"
                >
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs opacity-80">Get it on</div>
                    <div className="text-sm font-semibold">Google Play</div>
                  </div>
                </a>
                <span className="absolute -top-2 -right-2 rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-white">
                  Coming Soon
                </span>
              </div>

              {/* Secondary CTA */}
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 font-medium transition-colors hover:bg-muted"
              >
                See how it works
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </a>
            </motion.div>
          </div>

          {/* Phone Mockup Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center lg:justify-end"
          >
            <PhoneCarousel />
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-1/2 right-0 h-[600px] w-[600px] rounded-full bg-secondary/5 blur-3xl" />
      </div>
    </section>
  )
}
