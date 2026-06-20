"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Do I need to connect my existing Etsy store?",
    answer:
      "No! ListSmarter works completely standalone. You create listings in the app and copy them to Etsy when ready. We don't require API access to your Etsy account, which means zero risk to your shop's standing and no complicated setup.",
  },
  {
    question: "How does the AI generate listing content?",
    answer:
      "Our AI analyzes your product photos to understand what you're selling, then generates optimized titles, descriptions, and tags based on proven SEO strategies and Etsy's search algorithm. All 7 Etsy sections are auto-filled using your saved shop defaults, so every listing matches your brand voice.",
  },
  {
    question: "Will my listings sound generic or AI-generated?",
    answer:
      "Not at all! ListSmarter learns your brand voice and writing style. You can save templates, description snippets, and shop profiles so the AI generates unique, natural-sounding content that matches your shop's personality every time.",
  },
  {
    question: "Can I manage multiple Etsy shops?",
    answer:
      "Yes! Free users get 1 shop profile, Starter users get 2, Pro users get 5, and Power Seller users get unlimited shops. Each shop has its own brand voice, template defaults, and reusable assets like size charts and care cards.",
  },
  {
    question: "What about privacy and my product photos?",
    answer:
      "Your photos and listings stay private. We don't share your content with other users or use it to train public AI models. You can delete your data anytime from your account settings.",
  },
  {
    question: "What social platforms does ListSmarter support?",
    answer:
      "ListSmarter generates ready-to-post content for Instagram, TikTok, Pinterest, Facebook, and X (Twitter). Each post is tuned for the platform with appropriate hashtags, captions, and formatting. You can also generate lifestyle photos for your social content.",
  },
  {
    question: "Is ListSmarter compliant with Etsy's Terms of Service?",
    answer:
      "Yes, absolutely. ListSmarter is designed to help you create better listings while staying fully compliant with Etsy's policies. We don't automate posting or any actions that violate Etsy's Terms of Service.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Yes! You can cancel your subscription at any time with no questions asked. You'll continue to have access to your plan's features until the end of your billing period.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="bg-muted/30 py-20 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-sm font-medium text-secondary">FAQ</span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Got questions? We&apos;ve got answers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-12"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
