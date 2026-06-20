import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/landing/navigation"
import { Footer } from "@/components/landing/footer"

export const metadata: Metadata = {
  title: "Terms of Service - ListSmarter",
  description:
    "Read the terms and conditions for using ListSmarter, the AI-powered Etsy listing assistant.",
}

const tableOfContents = [
  { id: "acceptance", title: "Acceptance of Terms" },
  { id: "license", title: "License to Use" },
  { id: "accounts", title: "User Accounts" },
  { id: "etsy-compliance", title: "Etsy Compliance" },
  { id: "subscriptions", title: "Subscriptions & Billing" },
  { id: "prohibited", title: "Prohibited Uses" },
  { id: "intellectual-property", title: "Intellectual Property" },
  { id: "ai-content", title: "AI-Generated Content" },
  { id: "disclaimers", title: "Disclaimers" },
  { id: "limitation", title: "Limitation of Liability" },
  { id: "termination", title: "Termination" },
  { id: "governing-law", title: "Governing Law" },
  { id: "changes", title: "Changes to Terms" },
  { id: "contact", title: "Contact" },
]

export default function TermsPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Please read these terms carefully before using ListSmarter.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              <strong>Last updated:</strong> April 24, 2026
            </p>
          </div>

          {/* Table of Contents */}
          <nav className="mb-12 rounded-2xl border border-border bg-muted/30 p-6">
            <h2 className="font-serif text-lg font-semibold mb-4">
              Table of Contents
            </h2>
            <ol className="grid gap-2 sm:grid-cols-2">
              {tableOfContents.map((item, index) => (
                <li key={item.id}>
                  <Link
                    href={`#${item.id}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {index + 1}. {item.title}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          {/* Content */}
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <section id="acceptance" className="mb-12 scroll-mt-24">
              <h2 className="font-serif text-2xl font-bold mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                By downloading, accessing, or using ListSmarter (&quot;the
                App&quot;), you agree to be bound by these Terms of Service
                (&quot;Terms&quot;). If you do not agree to these Terms, do not
                use the App.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                These Terms constitute a legally binding agreement between you
                and ListSmarter (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;).
                We reserve the right to modify these Terms at any time. Your
                continued use of the App after any changes indicates your
                acceptance of the modified Terms.
              </p>
            </section>

            <section id="license" className="mb-12 scroll-mt-24">
              <h2 className="font-serif text-2xl font-bold mb-4">
                2. License to Use
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Subject to these Terms, we grant you a limited, non-exclusive,
                non-transferable, revocable license to use the App for your
                personal or business purposes in connection with your Etsy shop.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                This license does not include the right to:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-4">
                <li>
                  Modify, adapt, or create derivative works of the App
                </li>
                <li>Reverse engineer, decompile, or disassemble the App</li>
                <li>
                  Remove any proprietary notices or labels from the App
                </li>
                <li>Use the App for any unlawful purpose</li>
                <li>
                  License, sell, rent, or lease the App to third parties
                </li>
                <li>Use the App to develop a competing product</li>
              </ul>
            </section>

            <section id="accounts" className="mb-12 scroll-mt-24">
              <h2 className="font-serif text-2xl font-bold mb-4">
                3. User Accounts
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To use certain features of the App, you must create an account.
                You agree to:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Provide accurate and complete registration information</li>
                <li>
                  Maintain the security of your password and account credentials
                </li>
                <li>
                  Promptly update any changes to your account information
                </li>
                <li>
                  Accept responsibility for all activities under your account
                </li>
                <li>
                  Notify us immediately of any unauthorized use of your account
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                You must be at least 13 years old to create an account. If you
                are under 18, you represent that your parent or legal guardian
                has reviewed and agreed to these Terms.
              </p>
            </section>

            <section id="etsy-compliance" className="mb-12 scroll-mt-24">
              <h2 className="font-serif text-2xl font-bold mb-4">
                4. Etsy Compliance
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>You are solely responsible for ensuring your Etsy
                listings comply with Etsy&apos;s policies.</strong> While ListSmarter
                provides tools to help with compliance, you must:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>
                  Review and verify all AI-generated content before publishing
                </li>
                <li>
                  Follow Etsy&apos;s Terms of Service, Seller Policy, and all
                  applicable guidelines
                </li>
                <li>
                  Not use the App to create duplicate or misleading listings
                </li>
                <li>
                  Not engage in keyword stuffing or other SEO manipulation
                  tactics prohibited by Etsy
                </li>
                <li>
                  Respect rate limits and not abuse the Etsy API connection
                </li>
                <li>
                  Ensure all product descriptions accurately represent your items
                </li>
              </ul>
              <div className="rounded-xl border border-primary/30 bg-primary/5 p-6 mt-6">
                <p className="text-sm font-medium text-primary">Important Notice</p>
                <p className="text-sm text-muted-foreground mt-2">
                  ListSmarter is not affiliated with or endorsed by Etsy, Inc. We
                  are an independent tool designed to help sellers create better
                  listings. Any policy violations or account issues with Etsy are
                  your sole responsibility.
                </p>
              </div>
            </section>

            <section id="subscriptions" className="mb-12 scroll-mt-24">
              <h2 className="font-serif text-2xl font-bold mb-4">
                5. Subscriptions & Billing
              </h2>
              <h3 className="font-semibold text-lg mt-6 mb-3">
                Free Tier
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                The free tier provides limited access to App features as
                described on our pricing page. Free features may be modified or
                limited at any time.
              </p>

              <h3 className="font-semibold text-lg mt-6 mb-3">
                Paid Subscriptions
              </h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>
                  <strong>Billing:</strong> Subscriptions are billed in advance
                  on a monthly or annual basis
                </li>
                <li>
                  <strong>Auto-renewal:</strong> Subscriptions automatically
                  renew unless cancelled at least 24 hours before the end of the
                  current period
                </li>
                <li>
                  <strong>Payment:</strong> Processed through Apple App Store or
                  Google Play. Payment terms are subject to each platform&apos;s
                  policies
                </li>
                <li>
                  <strong>Price changes:</strong> We may change subscription
                  prices with 30 days notice. Price changes take effect at your
                  next renewal
                </li>
              </ul>

              <h3 className="font-semibold text-lg mt-6 mb-3">
                Cancellation & Refunds
              </h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>
                  You may cancel your subscription at any time through your
                  device&apos;s app store settings
                </li>
                <li>
                  Upon cancellation, you retain access until the end of your
                  current billing period
                </li>
                <li>
                  Refunds for monthly subscriptions are handled according to
                  Apple&apos;s or Google&apos;s refund policies
                </li>
                <li>
                  Annual subscribers may request a prorated refund within 30
                  days of purchase by contacting support
                </li>
              </ul>
            </section>

            <section id="prohibited" className="mb-12 scroll-mt-24">
              <h2 className="font-serif text-2xl font-bold mb-4">
                6. Prohibited Uses
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You agree not to use the App to:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>
                  Violate any applicable laws, regulations, or third-party rights
                </li>
                <li>
                  Create listings for prohibited items under Etsy&apos;s policies
                </li>
                <li>
                  Generate false, misleading, or deceptive content
                </li>
                <li>
                  Harass, abuse, or harm other users or Etsy sellers
                </li>
                <li>
                  Introduce malware, viruses, or other harmful code
                </li>
                <li>
                  Attempt to gain unauthorized access to our systems
                </li>
                <li>
                  Scrape, crawl, or collect data from the App without permission
                </li>
                <li>
                  Use automated systems (bots) to access the App excessively
                </li>
                <li>
                  Resell or redistribute App features to third parties
                </li>
                <li>
                  Interfere with or disrupt the App&apos;s functionality
                </li>
              </ul>
            </section>

            <section id="intellectual-property" className="mb-12 scroll-mt-24">
              <h2 className="font-serif text-2xl font-bold mb-4">
                7. Intellectual Property
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The App and its original content, features, and functionality
                are owned by ListSmarter and protected by international copyright,
                trademark, and other intellectual property laws.
              </p>
              <h3 className="font-semibold text-lg mt-6 mb-3">Your Content</h3>
              <p className="text-muted-foreground leading-relaxed">
                You retain ownership of all photos, text, and other content you
                upload to the App. By using the App, you grant us a limited
                license to process your content solely for the purpose of
                providing our services.
              </p>
            </section>

            <section id="ai-content" className="mb-12 scroll-mt-24">
              <h2 className="font-serif text-2xl font-bold mb-4">
                8. AI-Generated Content
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                ListSmarter uses artificial intelligence to generate listing
                content. Regarding AI-generated content:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>
                  <strong>Ownership:</strong> You own the AI-generated titles,
                  descriptions, and tags created for your listings
                </li>
                <li>
                  <strong>Review required:</strong> You must review all
                  AI-generated content for accuracy before publishing
                </li>
                <li>
                  <strong>No guarantee:</strong> We do not guarantee that
                  AI-generated content will be accurate, complete, or suitable
                  for your purposes
                </li>
                <li>
                  <strong>Your responsibility:</strong> You are solely
                  responsible for the content you publish, regardless of whether
                  it was AI-generated
                </li>
                <li>
                  <strong>Factual accuracy:</strong> AI may produce errors or
                  inaccuracies. Always verify factual claims before publishing
                </li>
              </ul>
            </section>

            <section id="disclaimers" className="mb-12 scroll-mt-24">
              <h2 className="font-serif text-2xl font-bold mb-4">
                9. Disclaimers
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                THE APP IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot;
                WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED,
                INCLUDING BUT NOT LIMITED TO:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>
                  Warranties of merchantability or fitness for a particular
                  purpose
                </li>
                <li>Warranties that the App will be uninterrupted or error-free</li>
                <li>
                  Warranties regarding the accuracy of AI-generated content
                </li>
                <li>
                  Warranties that your listings will perform better or generate
                  sales
                </li>
                <li>
                  Warranties regarding compatibility with Etsy&apos;s future
                  policies
                </li>
              </ul>
            </section>

            <section id="limitation" className="mb-12 scroll-mt-24">
              <h2 className="font-serif text-2xl font-bold mb-4">
                10. Limitation of Liability
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, LISTSMART SHALL NOT BE
                LIABLE FOR:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>
                  Any indirect, incidental, special, consequential, or punitive
                  damages
                </li>
                <li>Loss of profits, revenue, data, or business opportunities</li>
                <li>
                  Any Etsy account suspensions, listing removals, or policy
                  violations
                </li>
                <li>
                  Damages arising from your use of AI-generated content
                </li>
                <li>
                  Any issues with third-party services (Etsy, payment processors,
                  etc.)
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Our total liability for any claims arising from these Terms or
                your use of the App shall not exceed the amount you paid us in
                subscription fees during the 12 months preceding the claim.
              </p>
            </section>

            <section id="termination" className="mb-12 scroll-mt-24">
              <h2 className="font-serif text-2xl font-bold mb-4">
                11. Termination
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We may terminate or suspend your account and access to the App
                immediately, without prior notice, if:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>You breach any provision of these Terms</li>
                <li>You violate Etsy&apos;s policies using our App</li>
                <li>We suspect fraudulent or abusive behavior</li>
                <li>Required by law or regulatory authority</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Upon termination, your right to use the App ceases immediately.
                Provisions that by their nature should survive termination will
                survive (including ownership provisions, warranty disclaimers,
                and limitations of liability).
              </p>
            </section>

            <section id="governing-law" className="mb-12 scroll-mt-24">
              <h2 className="font-serif text-2xl font-bold mb-4">
                12. Governing Law
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms shall be governed by and construed in accordance
                with the laws of the State of Delaware, United States, without
                regard to its conflict of law provisions. Any disputes arising
                from these Terms or your use of the App shall be resolved
                through binding arbitration in accordance with the rules of the
                American Arbitration Association, unless you are a consumer
                entitled to bring claims in your local courts.
              </p>
            </section>

            <section id="changes" className="mb-12 scroll-mt-24">
              <h2 className="font-serif text-2xl font-bold mb-4">
                13. Changes to Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify these Terms at any time. We will
                provide notice of material changes by posting the updated Terms
                in the App and updating the &quot;Last updated&quot; date. For
                significant changes, we will also notify you via email or
                in-app notification. Your continued use of the App after changes
                take effect constitutes acceptance of the modified Terms.
              </p>
            </section>

            <section id="contact" className="mb-12 scroll-mt-24">
              <h2 className="font-serif text-2xl font-bold mb-4">14. Contact</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have questions about these Terms, please contact us:
              </p>
              <div className="rounded-xl border border-border bg-muted/30 p-6">
                <p className="font-semibold">ListSmarter Legal Team</p>
                <p className="text-muted-foreground mt-2">
                  Email:{" "}
                  <a
                    href="mailto:legal@listsmarter.app"
                    className="text-primary hover:underline"
                  >
                    legal@listsmarter.app
                  </a>
                </p>
                <p className="text-muted-foreground mt-1">
                  Support:{" "}
                  <Link href="/support" className="text-primary hover:underline">
                    listsmarter.app/support
                  </Link>
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
