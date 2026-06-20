"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Mail, MessageCircle, BookOpen, HelpCircle } from "lucide-react"
import { Navigation } from "@/components/landing/navigation"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const supportChannels = [
  {
    icon: Mail,
    title: "Email Support",
    description: "Get help from our support team within 24 hours",
    action: "support@listsmarter.app",
    href: "mailto:support@listsmarter.app",
  },
  {
    icon: MessageCircle,
    title: "Live Chat",
    description: "Chat with us in the app (Pro subscribers)",
    action: "Open App",
    href: "#",
  },
  {
    icon: BookOpen,
    title: "Help Center",
    description: "Browse tutorials, guides, and documentation",
    action: "listsmarter.app",
    href: "https://listsmarter.app",
  },
]

const faqs = [
  {
    category: "Getting Started",
    questions: [
      {
        question: "How do I connect my Etsy shop to ListSmarter?",
        answer:
          "After creating your ListSmarter account, go to Settings > Connected Accounts > Add Etsy Shop. You'll be redirected to Etsy to authorize the connection. Once approved, your shop will sync automatically.",
      },
      {
        question: "Is ListSmarter available on both iOS and Android?",
        answer:
          "Yes! ListSmarter is available on both the Apple App Store and Google Play Store. Download it for free and start creating optimized listings today.",
      },
      {
        question: "Do I need an Etsy shop to use ListSmarter?",
        answer:
          "You can explore ListSmarter's features without an Etsy shop, but to publish listings directly, you'll need to connect an active Etsy seller account.",
      },
    ],
  },
  {
    category: "AI & Listings",
    questions: [
      {
        question: "How accurate is the AI-generated content?",
        answer:
          "Our AI generates high-quality content based on your product photos and descriptions. However, we always recommend reviewing and personalizing the content before publishing. The AI learns from successful Etsy listings to maximize your SEO potential.",
      },
      {
        question: "Can I edit the AI-generated titles and descriptions?",
        answer:
          "Absolutely! All AI-generated content is fully editable. We encourage you to add your personal touch and brand voice. You can also regenerate content as many times as needed.",
      },
      {
        question: "Will using AI content violate Etsy's policies?",
        answer:
          "No, using AI to assist with listing creation is allowed by Etsy. However, you must ensure all content accurately represents your products. Our Policy Compliance Checker helps verify your listings before publishing.",
      },
    ],
  },
  {
    category: "Subscriptions & Billing",
    questions: [
      {
        question: "What's included in the free plan?",
        answer:
          "The free plan includes 5 AI-generated listings per month, basic photo editing, 10 SEO tag suggestions per listing, policy compliance checking, and community support.",
      },
      {
        question: "How do I cancel my subscription?",
        answer:
          "You can cancel your subscription anytime through your device's app store (Apple App Store or Google Play). Go to Settings > Subscriptions > ListSmarter > Cancel. You'll retain access until the end of your billing period.",
      },
      {
        question: "Do you offer refunds?",
        answer:
          "For monthly subscriptions, refunds are handled according to Apple's or Google's policies. Annual subscribers can request a prorated refund within 30 days of purchase by contacting our support team.",
      },
    ],
  },
  {
    category: "Photos & Editing",
    questions: [
      {
        question: "What image formats does ListSmarter support?",
        answer:
          "ListSmarter supports JPEG, PNG, HEIC, and WebP formats. For best results, we recommend uploading images at least 2000x2000 pixels. Images are automatically optimized for Etsy's requirements.",
      },
      {
        question: "How does background removal work?",
        answer:
          "Our AI-powered background removal tool automatically detects your product and removes the background. You can then choose a solid color, transparent background, or one of our professional backdrop options.",
      },
      {
        question: "Are my photos stored securely?",
        answer:
          "Yes, all uploads are encrypted in transit and at rest. Session photos are automatically deleted within 24 hours unless you save them to your account. See our Privacy Policy for full details.",
      },
    ],
  },
]

export default function SupportPage() {
  const [formSubmitted, setFormSubmitted] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would send the form data to a backend
    setFormSubmitted(true)
  }

  return (
    <>
      <Navigation />
      <main className="pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl">
              How can we help?
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Get support, browse our FAQ, or reach out to our team directly.
              We&apos;re here to help you succeed on Etsy.
            </p>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Built by sellers, for sellers. ListSmarter was created to help Etsy 
              entrepreneurs succeed — not to enable copying. We have zero tolerance 
              for the reproduction of another seller&apos;s content, images, store designs, 
              or intellectual property. Our tools are designed to help you create 
              original, standout listings that reflect your unique brand.
            </p>
          </motion.div>

          {/* Support Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid gap-6 md:grid-cols-3 mb-20"
          >
            {supportChannels.map((channel) => (
              <a
                key={channel.title}
                href={channel.href}
                className="group flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center transition-all hover:border-primary/50 hover:shadow-lg"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <channel.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-semibold">
                  {channel.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {channel.description}
                </p>
                <span className="mt-4 text-sm font-medium text-primary">
                  {channel.action}
                </span>
              </a>
            ))}
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-2">
                <HelpCircle className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-primary">FAQ</span>
              </div>
              <h2 className="font-serif text-3xl font-bold tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {faqs.map((category) => (
                <div key={category.category}>
                  <h3 className="font-serif text-lg font-semibold mb-4">
                    {category.category}
                  </h3>
                  <Accordion type="single" collapsible className="w-full">
                    {category.questions.map((faq, index) => (
                      <AccordionItem
                        key={index}
                        value={`${category.category}-${index}`}
                      >
                        <AccordionTrigger className="text-left text-sm">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <div className="text-center mb-8">
              <h2 className="font-serif text-2xl font-bold tracking-tight">
                Still need help?
              </h2>
              <p className="mt-2 text-muted-foreground">
                Send us a message and we&apos;ll get back to you within 24 hours.
              </p>
            </div>

            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl border border-secondary/30 bg-secondary/5 p-8 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10">
                  <Mail className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-serif text-lg font-semibold">
                  Message Sent!
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Thanks for reaching out. We&apos;ll get back to you within 24
                  hours.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-border bg-card p-6 sm:p-8"
              >
                <div className="grid gap-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium mb-2"
                      >
                        Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your name"
                        required
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium mb-2"
                      >
                        Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        required
                        className="rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium mb-2"
                    >
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="How can we help?"
                      required
                      className="rounded-xl"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium mb-2"
                    >
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us more about your issue or question..."
                      rows={5}
                      required
                      className="rounded-xl resize-none"
                    />
                  </div>

                  <Button type="submit" className="w-full rounded-full">
                    Send Message
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}
