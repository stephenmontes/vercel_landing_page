"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Menu, X, ChevronDown, Play, BookOpen, Video, Sparkles, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/changelog", label: "Changelog" },
  { href: "/support", label: "Support" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
]

const tutorialLinks = [
  { href: "/tutorials", label: "All Tutorials", icon: Video, description: "Browse all video guides" },
  { href: "/tutorials?tab=getting-started", label: "Getting Started", icon: Play, description: "New to ListSmarter? Start here" },
  { href: "/tutorials?tab=seo", label: "SEO & Tags", icon: BookOpen, description: "Optimize your listings for search" },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
  const [isTutorialsOpen, setIsTutorialsOpen] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
    {/* Coming Soon Banner - Fixed at very top */}
    <div className="fixed top-0 left-0 right-0 z-50 border-b border-secondary/20 bg-secondary/10">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 sm:px-6 lg:px-8">
        <Sparkles className="h-4 w-4 text-secondary" />
        <span className="text-xs sm:text-sm font-medium text-secondary">
          Coming Soon — ListSmarter is launching on iOS and Android. Join the waitlist!
        </span>
      </div>
    </div>
    
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "fixed top-8 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-border shadow-sm"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="ListSmarter"
              width={180}
              height={48}
              className="h-8 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-1">
            {/* See how it works dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsTutorialsOpen(true)}
              onMouseLeave={() => setIsTutorialsOpen(false)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                See how it works
                <ChevronDown className={cn("h-4 w-4 transition-transform", isTutorialsOpen && "rotate-180")} />
              </button>
              
              {isTutorialsOpen && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="w-72 rounded-xl border border-border bg-card p-2 shadow-xl">
                    {tutorialLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <link.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{link.label}</div>
                          <div className="text-sm text-muted-foreground">{link.description}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex md:items-center md:gap-2">
            <Button asChild variant="outline" className="rounded-full">
              <a href="https://web.listsmarter.app" target="_blank" rel="noopener noreferrer">
                Open Web App
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild className="rounded-full">
              <Link href="#download">Download</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="border-t border-border bg-background py-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              <div className="px-4 py-2">
                <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  See how it works
                </div>
                <div className="mt-2 flex flex-col gap-1">
                  {tutorialLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-2 rounded-lg py-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
                    >
                      <link.icon className="h-4 w-4 text-primary" />
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="my-2 border-t border-border" />
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 px-4 pt-2">
                <Button asChild variant="outline" className="w-full rounded-full">
                  <a
                    href="https://web.listsmarter.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Open Web App
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Button asChild className="w-full rounded-full">
                  <Link href="#download">Download</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </nav>
    </motion.header>
    </>
  )
}
