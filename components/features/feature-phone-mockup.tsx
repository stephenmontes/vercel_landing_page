"use client"

import { motion } from "framer-motion"
import {
  Sparkles,
  Tag,
  ImageIcon,
  Copy,
  DollarSign,
  BarChart3,
  ShieldCheck,
  Bell,
  Building2,
  Lock,
  Camera,
  Check,
  TrendingUp,
  Palette,
  Layers,
  Calculator,
  AlertCircle,
  RefreshCw,
  Users,
} from "lucide-react"

type FeatureType =
  | "ai-generator"
  | "keyword-optimizer"
  | "photo-enhancer"
  | "bulk-templates"
  | "pricing-assistant"
  | "analytics"
  | "health-checker"
  | "reminders"
  | "multi-shop"
  | "security"
  | "ai-image-studio"

interface FeaturePhoneMockupProps {
  feature: FeatureType
  isReversed?: boolean
}

export function FeaturePhoneMockup({ feature, isReversed = false }: FeaturePhoneMockupProps) {
  const renderContent = () => {
    switch (feature) {
      case "ai-generator":
        return <AIGeneratorScreen />
      case "keyword-optimizer":
        return <KeywordOptimizerScreen />
      case "photo-enhancer":
        return <PhotoEnhancerScreen />
      case "bulk-templates":
        return <BulkTemplatesScreen />
      case "pricing-assistant":
        return <PricingAssistantScreen />
      case "analytics":
        return <AnalyticsScreen />
      case "health-checker":
        return <HealthCheckerScreen />
      case "reminders":
        return <RemindersScreen />
      case "multi-shop":
        return <MultiShopScreen />
      case "security":
        return <SecurityScreen />
      case "ai-image-studio":
        return <AIImageStudioScreen />
      default:
        return null
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateY: isReversed ? 10 : -10 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative"
      style={{ perspective: "1000px" }}
    >
      {/* Glow effect */}
      <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-primary/10 blur-3xl" />

      {/* iPhone Frame - 19.5:9 aspect ratio */}
      <div className="relative mx-auto w-[220px] sm:w-[240px]">
        {/* iPhone outer shell - titanium/space black style */}
        <div className="rounded-[2.5rem] bg-[#1a1a1a] p-[3px] shadow-2xl ring-1 ring-white/10">
          {/* Inner bezel */}
          <div className="rounded-[2.4rem] bg-[#0a0a0a] p-1.5">
            {/* iPhone screen with Dynamic Island - taller aspect ratio */}
            <div className="relative overflow-hidden rounded-[2.1rem] bg-card" style={{ aspectRatio: "9/19.5" }}>
              {/* Dynamic Island */}
              <div className="absolute left-1/2 top-2 z-20 -translate-x-1/2">
                <div className="flex h-[20px] w-[70px] items-center justify-center rounded-full bg-black">
                  {/* Camera dot */}
                  <div className="absolute right-2.5 h-[7px] w-[7px] rounded-full bg-[#1a1a2e] ring-1 ring-[#2a2a3e]">
                    <div className="absolute left-1/2 top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0f0f1a]" />
                  </div>
                </div>
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between px-4 pb-0.5 pt-2">
                <span className="text-[9px] font-semibold text-foreground">9:41</span>
                <div className="flex items-center gap-1">
                  {/* Signal bars */}
                  <div className="flex items-end gap-[1px]">
                    <div className="h-[2.5px] w-[2px] rounded-sm bg-foreground" />
                    <div className="h-[4px] w-[2px] rounded-sm bg-foreground" />
                    <div className="h-[5.5px] w-[2px] rounded-sm bg-foreground" />
                    <div className="h-[7px] w-[2px] rounded-sm bg-foreground" />
                  </div>
                  {/* WiFi */}
                  <svg className="h-[10px] w-[10px] text-foreground" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 18c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-5.27-3.54l1.42 1.41A5.98 5.98 0 0112 14c1.55 0 2.96.59 4.03 1.54l1.42-1.41A7.95 7.95 0 0012 12c-2.21 0-4.21.89-5.66 2.34l.39.12z"/>
                  </svg>
                  {/* Battery */}
                  <div className="flex items-center gap-0.5">
                    <div className="h-[8px] w-[16px] rounded-[2px] border border-foreground p-[1px]">
                      <div className="h-full w-[85%] rounded-[1px] bg-foreground" />
                    </div>
                    <div className="h-[3px] w-[1px] rounded-r-sm bg-foreground" />
                  </div>
                </div>
              </div>

              {/* App content */}
              <div className="flex h-full flex-col">
                <div className="flex-1 overflow-hidden">{renderContent()}</div>
                {/* Home indicator */}
                <div className="flex justify-center pb-1 pt-1">
                  <div className="h-[4px] w-[70px] rounded-full bg-foreground/20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function AIGeneratorScreen() {
  return (
    <div className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-serif text-base font-semibold">AI Listing</h3>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
        </div>
      </div>

      {/* Image preview */}
      <div className="mb-3 overflow-hidden rounded-xl bg-muted">
        <div className="flex aspect-[4/3] items-center justify-center">
          <div className="flex flex-col items-center">
            <Camera className="mb-1 h-6 w-6 text-muted-foreground" />
            <span className="text-[10px] text-muted-foreground">Photo added</span>
          </div>
        </div>
      </div>

      {/* Generated title */}
      <div className="mb-2 rounded-lg bg-primary/5 p-2.5">
        <div className="mb-1 flex items-center gap-1">
          <Sparkles className="h-2.5 w-2.5 text-primary" />
          <span className="text-[10px] font-medium text-primary">AI Title</span>
        </div>
        <p className="text-xs font-medium leading-tight">
          Handcrafted Ceramic Mug - Artisan Coffee Cup
        </p>
      </div>

      {/* Generated description */}
      <div className="mb-2 rounded-lg bg-secondary/5 p-2.5">
        <div className="mb-1 flex items-center gap-1">
          <Sparkles className="h-2.5 w-2.5 text-secondary" />
          <span className="text-[10px] font-medium text-secondary">Description</span>
        </div>
        <p className="text-[10px] leading-relaxed text-muted-foreground">
          Beautiful handmade ceramic mug perfect for your morning coffee...
        </p>
      </div>

      {/* Category suggestion */}
      <div className="flex items-center gap-2 rounded-lg bg-muted p-2">
        <Check className="h-3 w-3 text-secondary" />
        <span className="text-[10px] font-medium">Home & Living › Kitchen</span>
      </div>
    </div>
  )
}

function KeywordOptimizerScreen() {
  const tags = [
    { text: "ceramic mug", score: "green" },
    { text: "handmade", score: "green" },
    { text: "coffee cup", score: "green" },
    { text: "gift for her", score: "yellow" },
    { text: "artisan", score: "green" },
    { text: "pottery", score: "yellow" },
  ]

  return (
    <div className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-serif text-base font-semibold">Tag Optimizer</h3>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary/10">
          <Tag className="h-3.5 w-3.5 text-secondary" />
        </div>
      </div>

      {/* Tags count */}
      <div className="mb-3 flex items-center justify-between rounded-lg bg-muted p-2.5">
        <span className="text-xs font-medium">Tags filled</span>
        <span className="text-sm font-bold text-secondary">13/13</span>
      </div>

      {/* Tags grid */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {tags.map((tag, i) => (
          <span
            key={i}
            className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium ${
              tag.score === "green"
                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                tag.score === "green" ? "bg-green-500" : "bg-yellow-500"
              }`}
            />
            {tag.text}
          </span>
        ))}
      </div>

      {/* Trending keywords */}
      <div className="rounded-lg bg-primary/5 p-2.5">
        <div className="mb-2 flex items-center gap-1">
          <TrendingUp className="h-3 w-3 text-primary" />
          <span className="text-[10px] font-medium text-primary">Trending Now</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {["cozy", "minimal", "boho"].map((t) => (
            <span key={t} className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary">
              +{t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function PhotoEnhancerScreen() {
  return (
    <div className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-serif text-base font-semibold">Photo Editor</h3>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
          <ImageIcon className="h-3.5 w-3.5 text-primary" />
        </div>
      </div>

      {/* Before/After preview */}
      <div className="mb-3 grid grid-cols-2 gap-2">
        <div className="overflow-hidden rounded-lg bg-muted">
          <div className="aspect-square p-2">
            <div className="flex h-full items-center justify-center rounded bg-muted-foreground/10">
              <span className="text-[9px] text-muted-foreground">Before</span>
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-lg bg-secondary/10">
          <div className="aspect-square p-2">
            <div className="flex h-full items-center justify-center rounded bg-secondary/20">
              <span className="text-[9px] text-secondary">After</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tools */}
      <div className="mb-3 grid grid-cols-3 gap-2">
        {[
          { icon: Palette, label: "BG Remove" },
          { icon: Sparkles, label: "AI Scene" },
          { icon: Layers, label: "Batch Edit" },
        ].map(({ icon: Icon, label }) => (
          <button
            key={label}
            className="flex flex-col items-center gap-1 rounded-lg bg-muted p-2 transition-colors hover:bg-muted/80"
          >
            <Icon className="h-4 w-4 text-muted-foreground" />
            <span className="text-[9px] font-medium">{label}</span>
          </button>
        ))}
      </div>

      {/* Lifestyle scenes */}
      <div className="rounded-lg bg-primary/5 p-2.5">
        <span className="mb-2 block text-[10px] font-medium text-primary">
          AI Lifestyle Scenes
        </span>
        <div className="flex gap-1.5">
          {["Kitchen", "Office", "Garden"].map((scene) => (
            <span
              key={scene}
              className="rounded-full bg-card px-2 py-0.5 text-[9px] font-medium shadow-sm"
            >
              {scene}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function BulkTemplatesScreen() {
  return (
    <div className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-serif text-base font-semibold">Templates</h3>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary/10">
          <Copy className="h-3.5 w-3.5 text-secondary" />
        </div>
      </div>

      {/* Template cards */}
      <div className="mb-3 space-y-2">
        {["Jewelry Template", "Home Decor", "Art Prints"].map((name, i) => (
          <div
            key={name}
            className="flex items-center justify-between rounded-lg bg-muted p-2.5"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-card">
                <Layers className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs font-medium">{name}</p>
                <p className="text-[10px] text-muted-foreground">{3 + i} fields</p>
              </div>
            </div>
            <Copy className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-2">
        <button className="rounded-lg bg-primary/10 p-2 text-[10px] font-medium text-primary">
          CSV Import
        </button>
        <button className="rounded-lg bg-secondary/10 p-2 text-[10px] font-medium text-secondary">
          Bulk Upload
        </button>
      </div>
    </div>
  )
}

function PricingAssistantScreen() {
  return (
    <div className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-serif text-base font-semibold">Smart Pricing</h3>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
          <DollarSign className="h-3.5 w-3.5 text-primary" />
        </div>
      </div>

      {/* Price suggestion */}
      <div className="mb-3 rounded-xl bg-primary/5 p-3 text-center">
        <span className="text-[10px] text-muted-foreground">Suggested Price</span>
        <p className="text-2xl font-bold text-primary">$24.99</p>
        <span className="text-[10px] text-secondary">+$8 profit margin</span>
      </div>

      {/* Competitor analysis */}
      <div className="mb-3 rounded-lg bg-muted p-2.5">
        <div className="mb-2 flex items-center gap-1">
          <BarChart3 className="h-3 w-3 text-muted-foreground" />
          <span className="text-[10px] font-medium">Competitor Range</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">$18</span>
          <div className="mx-2 h-1.5 flex-1 overflow-hidden rounded-full bg-muted-foreground/20">
            <div className="h-full w-3/5 rounded-full bg-primary" />
          </div>
          <span className="text-muted-foreground">$35</span>
        </div>
      </div>

      {/* Profit calculator */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-secondary/10 p-2 text-center">
          <Calculator className="mx-auto mb-1 h-3.5 w-3.5 text-secondary" />
          <span className="text-[10px] font-medium text-secondary">Profit Calc</span>
        </div>
        <div className="rounded-lg bg-primary/10 p-2 text-center">
          <Tag className="mx-auto mb-1 h-3.5 w-3.5 text-primary" />
          <span className="text-[10px] font-medium text-primary">Sale Ideas</span>
        </div>
      </div>
    </div>
  )
}

function AnalyticsScreen() {
  return (
    <div className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-serif text-base font-semibold">Analytics</h3>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary/10">
          <BarChart3 className="h-3.5 w-3.5 text-secondary" />
        </div>
      </div>

      {/* Stats cards */}
      <div className="mb-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-primary/10 p-2.5 text-center">
          <span className="text-lg font-bold text-primary">1.2K</span>
          <p className="text-[10px] text-muted-foreground">Views</p>
        </div>
        <div className="rounded-lg bg-secondary/10 p-2.5 text-center">
          <span className="text-lg font-bold text-secondary">47</span>
          <p className="text-[10px] text-muted-foreground">Sales</p>
        </div>
      </div>

      {/* Top performing */}
      <div className="mb-3 rounded-lg bg-muted p-2.5">
        <span className="mb-2 block text-[10px] font-medium">Top Listings</span>
        <div className="space-y-1.5">
          {["Ceramic Mug Set", "Wool Scarf"].map((item, i) => (
            <div key={item} className="flex items-center justify-between">
              <span className="text-[10px]">{item}</span>
              <span className="text-[10px] font-medium text-secondary">
                {i === 0 ? "↑ 24%" : "↑ 18%"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* AI insights */}
      <div className="rounded-lg bg-primary/5 p-2.5">
        <div className="flex items-center gap-1">
          <Sparkles className="h-3 w-3 text-primary" />
          <span className="text-[10px] font-medium text-primary">Weekly Insight</span>
        </div>
        <p className="mt-1 text-[10px] text-muted-foreground">
          Holiday keywords trending 40% higher this week
        </p>
      </div>
    </div>
  )
}

function HealthCheckerScreen() {
  return (
    <div className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-serif text-base font-semibold">Health Check</h3>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary/10">
          <ShieldCheck className="h-3.5 w-3.5 text-secondary" />
        </div>
      </div>

      {/* Overall score */}
      <div className="mb-3 rounded-xl bg-secondary/10 p-3 text-center">
        <div className="mx-auto mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20">
          <span className="text-lg font-bold text-secondary">92</span>
        </div>
        <span className="text-[10px] text-muted-foreground">Listing Score</span>
      </div>

      {/* Issues */}
      <div className="mb-3 space-y-2">
        <div className="flex items-center gap-2 rounded-lg bg-green-100 p-2 dark:bg-green-900/20">
          <Check className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
          <span className="text-[10px] font-medium text-green-700 dark:text-green-300">
            All 13 tags filled
          </span>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900/20">
          <AlertCircle className="h-3.5 w-3.5 text-yellow-600 dark:text-yellow-400" />
          <span className="text-[10px] font-medium text-yellow-700 dark:text-yellow-300">
            Title could be stronger
          </span>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-green-100 p-2 dark:bg-green-900/20">
          <Check className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
          <span className="text-[10px] font-medium text-green-700 dark:text-green-300">
            Policy compliant
          </span>
        </div>
      </div>

      <button className="w-full rounded-lg bg-primary p-2 text-[10px] font-medium text-primary-foreground">
        Fix Issues
      </button>
    </div>
  )
}

function RemindersScreen() {
  return (
    <div className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-serif text-base font-semibold">Reminders</h3>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
          <Bell className="h-3.5 w-3.5 text-primary" />
        </div>
      </div>

      {/* Notifications */}
      <div className="mb-3 space-y-2">
        <div className="rounded-lg bg-yellow-100 p-2.5 dark:bg-yellow-900/20">
          <div className="mb-1 flex items-center gap-1">
            <RefreshCw className="h-3 w-3 text-yellow-600 dark:text-yellow-400" />
            <span className="text-[10px] font-medium text-yellow-700 dark:text-yellow-300">
              Renewal Due
            </span>
          </div>
          <p className="text-[10px] text-yellow-600 dark:text-yellow-400">
            3 listings expire in 2 days
          </p>
        </div>
        <div className="rounded-lg bg-red-100 p-2.5 dark:bg-red-900/20">
          <div className="mb-1 flex items-center gap-1">
            <AlertCircle className="h-3 w-3 text-red-600 dark:text-red-400" />
            <span className="text-[10px] font-medium text-red-700 dark:text-red-300">
              Low Stock
            </span>
          </div>
          <p className="text-[10px] text-red-600 dark:text-red-400">
            Ceramic Mug: Only 2 left
          </p>
        </div>
      </div>

      {/* Auto-renewal queue */}
      <div className="rounded-lg bg-muted p-2.5">
        <span className="mb-2 block text-[10px] font-medium">Auto-Renewal Queue</span>
        <div className="space-y-1.5">
          {["Wool Scarf", "Art Print Set"].map((item) => (
            <div key={item} className="flex items-center justify-between">
              <span className="text-[10px]">{item}</span>
              <span className="text-[10px] text-secondary">Scheduled</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function MultiShopScreen() {
  return (
    <div className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-serif text-base font-semibold">My Shops</h3>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary/10">
          <Building2 className="h-3.5 w-3.5 text-secondary" />
        </div>
      </div>

      {/* Shop cards */}
      <div className="space-y-2">
        {[
          { name: "Cozy Ceramics", listings: 45, sales: 128 },
          { name: "Artisan Prints", listings: 32, sales: 89 },
          { name: "Handmade Goods", listings: 28, sales: 67 },
        ].map((shop) => (
          <div key={shop.name} className="rounded-lg bg-muted p-2.5">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-4 w-4 text-primary" />
              </div>
              <span className="text-xs font-medium">{shop.name}</span>
            </div>
            <div className="flex gap-3 text-[10px] text-muted-foreground">
              <span>{shop.listings} listings</span>
              <span>{shop.sales} sales</span>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-3 w-full rounded-lg border border-dashed border-border p-2 text-[10px] font-medium text-muted-foreground">
        + Add Shop
      </button>
    </div>
  )
}

function SecurityScreen() {
  return (
    <div className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-serif text-base font-semibold">Security</h3>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary/10">
          <Lock className="h-3.5 w-3.5 text-secondary" />
        </div>
      </div>

      {/* Security status */}
      <div className="mb-3 rounded-xl bg-secondary/10 p-3 text-center">
        <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20">
          <ShieldCheck className="h-6 w-6 text-secondary" />
        </div>
        <p className="text-xs font-medium text-secondary">Fully Protected</p>
        <span className="text-[10px] text-muted-foreground">End-to-end encrypted</span>
      </div>

      {/* Security features */}
      <div className="space-y-2">
        {[
          "256-bit encryption",
          "Secure API connections",
          "No data sharing",
          "GDPR compliant",
        ].map((feature) => (
          <div
            key={feature}
            className="flex items-center gap-2 rounded-lg bg-muted p-2"
          >
            <Check className="h-3.5 w-3.5 text-secondary" />
            <span className="text-[10px] font-medium">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function AIImageStudioScreen() {
  return (
    <div className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-serif text-base font-semibold">AI Image Studio</h3>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary/10">
          <Sparkles className="h-3.5 w-3.5 text-secondary" />
        </div>
      </div>

      {/* Reference photo button */}
      <button className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-secondary p-3 text-secondary-foreground">
        <Camera className="h-4 w-4" />
        <span className="text-xs font-medium">Reference photo</span>
      </button>

      {/* Product preview */}
      <div className="mb-3 overflow-hidden rounded-xl bg-muted">
        <div className="flex aspect-[4/3] items-center justify-center">
          <div className="flex flex-col items-center">
            <ImageIcon className="mb-1 h-8 w-8 text-muted-foreground/50" />
            <span className="text-[10px] text-muted-foreground">Product image</span>
          </div>
        </div>
      </div>

      {/* Prompt section */}
      <div className="mb-3 rounded-lg border border-border bg-card p-2.5">
        <div className="mb-1 flex items-center gap-1">
          <Sparkles className="h-2.5 w-2.5 text-secondary" />
          <span className="text-[10px] font-medium text-secondary">Prompt</span>
        </div>
        <p className="text-[10px] leading-relaxed text-muted-foreground">
          Minimalist ceramic vase on linen, soft window light, magazine style
        </p>
      </div>

      {/* Generated preview */}
      <div className="mb-3 rounded-lg bg-muted/50 p-2.5">
        <div className="mb-2 flex items-center gap-1">
          <Sparkles className="h-2.5 w-2.5 text-secondary" />
          <span className="text-[10px] font-medium text-secondary">Generated</span>
        </div>
        <div className="aspect-square w-16 overflow-hidden rounded-lg bg-muted">
          <div className="flex h-full items-center justify-center">
            <ImageIcon className="h-4 w-4 text-muted-foreground/30" />
          </div>
        </div>
      </div>

      {/* Generate button */}
      <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-secondary p-2.5 text-secondary-foreground">
        <Check className="h-3.5 w-3.5" />
        <span className="text-[10px] font-medium">Generate variations</span>
      </button>
    </div>
  )
}
