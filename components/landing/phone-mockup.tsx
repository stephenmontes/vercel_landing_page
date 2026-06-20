"use client"

import { motion } from "framer-motion"
import { Sparkles, Camera, Tag, Check } from "lucide-react"

export function PhoneMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateY: -15 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
      className="relative"
      style={{ perspective: "1000px" }}
    >
      {/* iPhone Frame - 19.5:9 aspect ratio */}
      <div className="relative mx-auto w-[240px] sm:w-[260px]">
        {/* iPhone outer shell - titanium/space black style */}
        <div className="rounded-[2.8rem] bg-[#1a1a1a] p-[3px] shadow-2xl ring-1 ring-white/10">
          {/* Inner bezel */}
          <div className="rounded-[2.7rem] bg-[#0a0a0a] p-1.5">
            {/* iPhone screen with Dynamic Island - taller aspect ratio */}
            <div className="relative overflow-hidden rounded-[2.4rem] bg-card" style={{ aspectRatio: "9/19.5" }}>
              {/* Dynamic Island */}
              <div className="absolute left-1/2 top-2 z-20 -translate-x-1/2">
                <div className="flex h-[22px] w-[80px] items-center justify-center rounded-full bg-black">
                  {/* Camera dot */}
                  <div className="absolute right-3 h-[8px] w-[8px] rounded-full bg-[#1a1a2e] ring-1 ring-[#2a2a3e]">
                    <div className="absolute left-1/2 top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0f0f1a]" />
                  </div>
                </div>
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between px-5 pb-0.5 pt-2.5">
                <span className="text-[10px] font-semibold text-foreground">9:41</span>
                <div className="flex items-center gap-1">
                  {/* Signal bars */}
                  <div className="flex items-end gap-[1.5px]">
                    <div className="h-[3px] w-[2px] rounded-sm bg-foreground" />
                    <div className="h-[5px] w-[2px] rounded-sm bg-foreground" />
                    <div className="h-[7px] w-[2px] rounded-sm bg-foreground" />
                    <div className="h-[9px] w-[2px] rounded-sm bg-foreground" />
                  </div>
                  {/* WiFi */}
                  <svg className="h-[11px] w-[11px] text-foreground" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 18c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-5.27-3.54l1.42 1.41A5.98 5.98 0 0112 14c1.55 0 2.96.59 4.03 1.54l1.42-1.41A7.95 7.95 0 0012 12c-2.21 0-4.21.89-5.66 2.34l.39.12z"/>
                  </svg>
                  {/* Battery */}
                  <div className="flex items-center gap-0.5">
                    <div className="h-[9px] w-[18px] rounded-[2px] border border-foreground p-[1px]">
                      <div className="h-full w-[85%] rounded-[1px] bg-foreground" />
                    </div>
                    <div className="h-[3px] w-[1px] rounded-r-sm bg-foreground" />
                  </div>
                </div>
              </div>

              {/* App content */}
              <div className="flex h-full flex-col p-3 pt-1">
                {/* App header */}
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-serif text-sm font-semibold">New Listing</h3>
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                    <Sparkles className="h-3 w-3 text-primary" />
                  </div>
                </div>

                {/* Image upload area */}
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="mb-3 overflow-hidden rounded-xl bg-muted"
                >
                  <div className="aspect-[4/3] p-3">
                    <div className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-background/50">
                      <Camera className="mb-1.5 h-6 w-6 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground">Add photos</span>
                    </div>
                  </div>
                </motion.div>

                {/* AI Generated content preview */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="mb-2 rounded-lg bg-secondary/10 p-2.5"
                >
                  <div className="mb-1 flex items-center gap-1.5">
                    <Sparkles className="h-2.5 w-2.5 text-secondary" />
                    <span className="text-[10px] font-medium text-secondary">AI Title</span>
                  </div>
                  <p className="text-xs font-medium leading-tight">
                    Handcrafted Ceramic Mug...
                  </p>
                </motion.div>

                {/* Tags preview */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="mb-3"
                >
                  <div className="mb-1.5 flex items-center gap-1.5">
                    <Tag className="h-2.5 w-2.5 text-muted-foreground" />
                    <span className="text-[10px] font-medium text-muted-foreground">SEO Tags</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {["ceramic", "handmade", "mug", "gift"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Compliance check */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                  className="flex items-center gap-1.5 rounded-lg bg-green-500/10 px-2.5 py-1.5"
                >
                  <Check className="h-3 w-3 text-green-600 dark:text-green-400" />
                  <span className="text-[10px] font-medium text-green-700 dark:text-green-300">
                    Policy compliant
                  </span>
                </motion.div>

                {/* Spacer to push home indicator down */}
                <div className="flex-1" />

                {/* Home indicator */}
                <div className="flex justify-center pb-1 pt-2">
                  <div className="h-[4px] w-[80px] rounded-full bg-foreground/20" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 1.4 }}
          className="absolute -right-4 top-1/4 rounded-2xl bg-card p-3 shadow-lg ring-1 ring-border"
        >
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs font-medium">AI Generated</p>
              <p className="text-[10px] text-muted-foreground">13 tags optimized</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0, x: -20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 1.6 }}
          className="absolute -left-4 bottom-1/3 rounded-2xl bg-card p-3 shadow-lg ring-1 ring-border"
        >
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/10">
              <Check className="h-4 w-4 text-secondary" />
            </div>
            <div>
              <p className="text-xs font-medium">SEO Score</p>
              <p className="text-[10px] font-semibold text-secondary">98/100</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
