"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/landing/navigation"
import { Footer } from "@/components/landing/footer"
import { Play, Clock, Eye, ThumbsUp, Filter, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const tabs = [
  { id: "all", label: "All" },
  { id: "getting-started", label: "Getting Started" },
  { id: "listings", label: "Listings" },
  { id: "seo", label: "SEO & Tags" },
  { id: "social", label: "Social Media" },
  { id: "analytics", label: "Analytics" },
  { id: "advanced", label: "Advanced Tips" },
]

const videos = [
  {
    id: "1",
    title: "Getting Started with ListSmarter in 5 Minutes",
    thumbnail: "/screenshots/homepg.png",
    duration: "5:23",
    views: "0",
    likes: "0",
    category: "getting-started",
    description: "Learn the basics of ListSmarter and create your first listing in just 5 minutes.",
    featured: true,
  },
  {
    id: "2",
    title: "How to Create Your First Etsy Listing",
    thumbnail: "/screenshots/listing-builder.png",
    duration: "8:45",
    views: "0",
    likes: "0",
    category: "listings",
    description: "Step-by-step guide to creating optimized Etsy listings from your product photos.",
  },
  {
    id: "3",
    title: "SEO Title Optimization for Maximum Visibility",
    thumbnail: "/screenshots/seo-title.png",
    duration: "12:30",
    views: "0",
    likes: "0",
    category: "seo",
    description: "Master SEO titles that get your products found in Etsy search.",
  },
  {
    id: "4",
    title: "Generate Lifestyle Photos with AI",
    thumbnail: "/screenshots/lifestyle-photos.png",
    duration: "7:15",
    views: "0",
    likes: "0",
    category: "listings",
    description: "Create stunning lifestyle photos without a photo studio.",
  },
  {
    id: "5",
    title: "Social Media Posting: Instagram, TikTok & Pinterest",
    thumbnail: "/screenshots/social.png",
    duration: "10:20",
    views: "0",
    likes: "0",
    category: "social",
    description: "Turn your listings into social media content in one tap.",
  },
  {
    id: "6",
    title: "Understanding Your Analytics Dashboard",
    thumbnail: "/screenshots/analytics.png",
    duration: "6:45",
    views: "0",
    likes: "0",
    category: "analytics",
    description: "Audit your listings and improve your SEO score.",
  },
  {
    id: "7",
    title: "Competitor Analysis: Learn from Top Sellers",
    thumbnail: "/screenshots/competitor.png",
    duration: "9:10",
    views: "0",
    likes: "0",
    category: "analytics",
    description: "Track competitor listings and find opportunities in your niche.",
  },
  {
    id: "8",
    title: "Setting Up Your Shop Profile with AI",
    thumbnail: "/screenshots/setup-shop.png",
    duration: "11:00",
    views: "0",
    likes: "0",
    category: "getting-started",
    description: "Let AI build your complete shop profile, snippets, and templates.",
  },
  {
    id: "9",
    title: "AI Shop Builder: Complete Walkthrough",
    thumbnail: "/screenshots/ai-shop-builder.png",
    duration: "15:30",
    views: "0",
    likes: "0",
    category: "advanced",
    description: "Deep dive into the AI Shop Builder chat for end-to-end shop setup.",
  },
  {
    id: "10",
    title: "Reusable Snippets: Save Hours Every Week",
    thumbnail: "/screenshots/snippets.png",
    duration: "6:20",
    views: "0",
    likes: "0",
    category: "advanced",
    description: "Create and manage reusable copy blocks for consistent listings.",
  },
  {
    id: "11",
    title: "Weekly Etsy SEO Tips from Top Creators",
    thumbnail: "/screenshots/tutorials.png",
    duration: "14:45",
    views: "0",
    likes: "0",
    category: "seo",
    description: "Curated tips from the best Etsy educators, updated weekly.",
  },
  {
    id: "12",
    title: "Creating YouTube Videos for Your Products",
    thumbnail: "/screenshots/youtube-videos.png",
    duration: "13:20",
    views: "0",
    likes: "0",
    category: "social",
    description: "Generate video scripts and briefs for YouTube Shorts and long-form content.",
  },
]

export default function TutorialsPage() {
  const [activeTab, setActiveTab] = React.useState("all")
  
  const filteredVideos = activeTab === "all" 
    ? videos 
    : videos.filter(video => video.category === activeTab)

  const featuredVideo = videos.find(v => v.featured)

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background pt-20">
        {/* Coming Soon Banner */}
        <div className="border-b border-secondary/20 bg-secondary/10">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-3 sm:px-6 lg:px-8">
            <Sparkles className="h-5 w-5 text-secondary" />
            <span className="text-sm font-medium text-secondary">
              Coming Soon — Video tutorials are in production. Check back shortly!
            </span>
          </div>
        </div>

        {/* Header */}
        <div className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <h1 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
                Tutorials
              </h1>
              <span className="rounded-full bg-secondary/20 px-3 py-1 text-xs font-semibold text-secondary">
                Coming Soon
              </span>
            </div>
            <p className="mt-2 text-lg text-muted-foreground">
              Learn how to get the most out of ListSmarter with step-by-step video guides.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="sticky top-16 z-40 border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 overflow-x-auto py-3 scrollbar-hide">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Featured Video */}
          {activeTab === "all" && featuredVideo && (
            <div className="mb-10">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Featured
              </h2>
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="group relative aspect-video overflow-hidden rounded-xl bg-muted">
                  <Image
                    src={featuredVideo.thumbnail}
                    alt={featuredVideo.title}
                    fill
                    className="object-contain transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg">
                      <Play className="h-8 w-8 text-primary" fill="currentColor" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 rounded bg-black/80 px-2 py-1 text-xs font-medium text-white">
                    {featuredVideo.duration}
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <h3 className="font-serif text-2xl font-bold text-foreground">
                    {featuredVideo.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground">
                    {featuredVideo.description}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {featuredVideo.views} views
                    </span>
                    <span className="flex items-center gap-1">
                      <ThumbsUp className="h-4 w-4" />
                      {featuredVideo.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {featuredVideo.duration}
                    </span>
                  </div>
                  <Button className="mt-6 w-fit rounded-full" size="lg">
                    <Play className="mr-2 h-4 w-4" fill="currentColor" />
                    Watch Now
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Video Grid */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                {activeTab === "all" ? "All Videos" : tabs.find(t => t.id === activeTab)?.label}
              </h2>
              <span className="text-sm text-muted-foreground">
                {filteredVideos.length} videos
              </span>
            </div>
            
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredVideos.map((video) => (
                <div key={video.id} className="group cursor-pointer">
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      className="object-contain transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-lg">
                        <Play className="h-5 w-5 text-primary" fill="currentColor" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-medium text-white">
                      {video.duration}
                    </div>
                  </div>
                  <div className="mt-3">
                    <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-primary">
                      {video.title}
                    </h3>
                    <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {video.views}
                      </span>
                      <span className="flex items-center gap-1">
                        <ThumbsUp className="h-3 w-3" />
                        {video.likes}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Empty State */}
          {filteredVideos.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-muted-foreground">No videos in this category yet.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
