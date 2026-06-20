"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  Camera,
  Sparkles,
  FileText,
  Tag,
  Settings,
  Store,
  Image as ImageIcon,
  Layers,
  Share2,
  BarChart3,
  TrendingUp,
  Lightbulb,
  Palette,
  Wand2,
  Copy,
  FolderOpen,
  ImagePlus,
  Video,
  Users,
  DollarSign,
} from "lucide-react"

const featureBlocks = [
  {
    id: "ai-listing",
    title: "AI Shop & Listing Builder",
    description: "From photo to published listing in seconds",
    features: [
      {
        icon: Camera,
        name: "AI from Photo",
        description: "Upload a product photo and get a complete listing draft",
      },
      {
        icon: Sparkles,
        name: "SEO Title Generator",
        description: "Optimized titles with trending keywords",
      },
      {
        icon: FileText,
        name: "Smart Descriptions",
        description: "Compelling copy that converts browsers to buyers",
      },
      {
        icon: Tag,
        name: "Tag Suggestions",
        description: "All 13 tags filled with high-traffic terms",
      },
      {
        icon: Settings,
        name: "Shop Defaults",
        description: "Auto-fill shipping, policies, and item details",
      },
      {
        icon: Store,
        name: "Multi-Shop Support",
        description: "Manage unlimited shops from one dashboard",
      },
    ],
  },
  {
    id: "templates",
    title: "Templates & Reusables",
    description: "Save time with smart defaults and quick-copy snippets",
    features: [
      {
        icon: Layers,
        name: "Listing Templates",
        description: "Create templates for product categories",
      },
      {
        icon: Copy,
        name: "Description Snippets",
        description: "Reusable blocks for care instructions, sizing, etc.",
      },
      {
        icon: FolderOpen,
        name: "Saved Tag Sets",
        description: "Quick-apply tag groups for similar products",
      },
      {
        icon: Settings,
        name: "Shop Profiles",
        description: "Different defaults per shop or product type",
      },
      {
        icon: ImagePlus,
        name: "Photos",
        description: "Save product photos and lifestyle shots for reuse",
      },
      {
        icon: Video,
        name: "Videos",
        description: "Store video clips for listings and social posts",
      },
    ],
  },
  {
    id: "visuals",
    title: "Visual & Creative Tools",
    description: "Stand out with AI-generated lifestyle imagery",
    features: [
      {
        icon: ImageIcon,
        name: "AI Lifestyle Mockups",
        description: "Generate styled product photos instantly",
      },
      {
        icon: Wand2,
        name: "Background Remover",
        description: "Clean cutouts for any product photo",
      },
      {
        icon: Palette,
        name: "Style Presets",
        description: "Consistent visual branding across listings",
      },
    ],
  },
  {
    id: "distribution",
    title: "Distribution & Analytics",
    description: "Publish everywhere and track what works",
    features: [
      {
        icon: Share2,
        name: "Social Post Generator",
        description: "Auto-create posts for Instagram, TikTok, Pinterest",
      },
      {
        icon: BarChart3,
        name: "Listing Analytics",
        description: "Track views, favorites, and conversion rates",
      },
      {
        icon: TrendingUp,
        name: "SEO Score",
        description: "Real-time optimization suggestions",
      },
      {
        icon: Lightbulb,
        name: "Daily Insights",
        description: "Personalized tips to improve performance",
      },
      {
        icon: Users,
        name: "Competitor Analysis",
        description: "Track similar listings and top sellers in your niche",
      },
      {
        icon: DollarSign,
        name: "Pricing Assistance",
        description: "Smart pricing suggestions based on market data",
      },
    ],
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-sm font-medium text-secondary">
            Everything You Need
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Powerful features for serious sellers
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            From AI-powered listing creation to multi-shop management, 
            ListSmarter has the tools to help you scale your Etsy business.
          </p>
        </motion.div>

        {/* Feature Blocks */}
        <div className="mt-16 space-y-16">
          {featureBlocks.map((block, blockIndex) => (
            <motion.div
              key={block.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: blockIndex * 0.1 }}
              className="rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <div className="mb-6">
                <h3 className="font-serif text-xl font-bold sm:text-2xl">
                  {block.title}
                </h3>
                <p className="mt-1 text-muted-foreground">{block.description}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {block.features.map((feature, featureIndex) => (
                  <motion.div
                    key={feature.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: blockIndex * 0.1 + featureIndex * 0.05,
                    }}
                    className="flex gap-3 rounded-lg bg-background p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">{feature.name}</h4>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
