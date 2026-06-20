import type { Metadata } from "next"
import { Navigation } from "@/components/landing/navigation"
import { Footer } from "@/components/landing/footer"

export const metadata: Metadata = {
  title: "Privacy Policy - ListSmarter",
  description:
    "Learn how ListSmarter collects, uses, and protects your personal information.",
}

export default function PrivacyPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-sm text-primary">
              Effective April 24, 2026
            </p>
          </div>

          <p className="mb-8 text-lg text-muted-foreground">
            We keep this short and human. Here&apos;s exactly what we collect, why, and how to delete it.
          </p>

          <hr className="my-10 border-border" />

          {/* Content */}
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">Summary</h2>
              <p className="text-muted-foreground leading-relaxed">
                We collect the minimum needed to generate listings, record product media, and keep your account working.
                We do not sell personal data. You can delete your data at any time by emailing{" "}
                <a href="mailto:support@listsmarter.app" className="text-primary hover:underline">
                  support@listsmarter.app
                </a>.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">Information We Collect</h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-3">
                <li>Account information you provide, such as your shop name, brand voice settings, and optional logo.</li>
                <li>Photos, videos, and voiceover audio you capture or upload to generate listings and YouTube content.</li>
                <li>Notes, descriptions, and listing drafts created inside the app.</li>
                <li>Etsy account identifiers if you choose to connect your Etsy shop via OAuth. We never see or store your Etsy password.</li>
                <li>Basic device and usage analytics, including crashes and feature usage, to improve app performance and reliability.</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-6">
                We may use privacy-focused analytics tools to understand app performance and feature usage.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">Recordings (Camera, Microphone, Video)</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                ListSmarter can record product photos, product videos, and voiceover narration.
                Recording only starts after you tap a visible record control inside the app,
                and a visible on-screen indicator is shown while recording is active.
                We never record in the background or without your awareness.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                You can revoke camera, microphone, or photo library permissions at any time
                in your iOS device settings.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">Where Your Media and Data Are Stored</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Photos, videos, voiceover audio, listing drafts, and shop data are uploaded to and stored on our secure servers operated by us and our hosting providers so you can access them across your devices.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Data is encrypted in transit using HTTPS/TLS and encrypted at rest.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We use industry-standard administrative, technical, and physical safeguards designed to protect your information from unauthorized access, disclosure, or misuse.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We retain your media and account data only as long as your account remains active or as needed to provide the service.
                Deleted accounts and associated stored media are permanently removed from active systems within 30 days unless retention is legally required.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">How We Use Your Information</h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-3">
                <li>Generate listing drafts and related content.</li>
                <li>Store and sync your photos, videos, and voiceovers across devices.</li>
                <li>Support Etsy exports when you choose to connect your Etsy shop.</li>
                <li>Process subscription billing through Apple and RevenueCat.</li>
                <li>Improve app quality, reliability, and performance.</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-6">
                Your recordings, uploaded content, and Etsy-derived data are never used to train public AI models.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">How We Share Information</h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-3">
                <li>With trusted AI infrastructure providers solely for generating listing drafts and related content.</li>
                <li>With Etsy, only when you explicitly export a listing draft using the official Etsy Open API.</li>
                <li>With Apple and RevenueCat for subscription and billing processing.</li>
                <li>With our hosting and storage providers to securely operate the service.</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-6">
                We never sell your personal data and never share it with advertisers or data brokers.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">Etsy Data — Freshness, Scope, and Use</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                When you connect your Etsy shop, ListSmarter requests only the minimum OAuth scopes needed to:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                <li>Read your shop information</li>
                <li>Read your listings</li>
                <li>Create draft listings on your behalf when you tap Export</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-4">
                ListSmarter only creates draft listings unless you explicitly choose to publish them within Etsy.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We never cache listing content for more than 6 hours or other Etsy-related content for more than 24 hours.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We never use Etsy-derived data to train AI models or perform cross-seller analytics, in accordance with the Etsy Open API Terms of Use.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">Etsy Buyer Notifications</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                ListSmarter never sends order, shipping, or tracking notifications to buyers on your behalf.
                All buyer-facing communication continues to flow through Etsy.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Notifications from ListSmarter are sent only to you, the seller, regarding your own shop activity and app usage.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">Data Breach Notification</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If we discover any incident that compromises or may compromise Etsy member data accessed through the Etsy API,
                we will notify Etsy&apos;s Data Protection Officer at{" "}
                <a href="mailto:dpo@etsy.com" className="text-primary hover:underline">dpo@etsy.com</a>{" "}
                and affected sellers within 24 hours of discovery, as required by Section 7 of the Etsy API Terms of Use.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We will also notify you if any personal data you provided to ListSmarter is involved in a security incident.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">Third-Party Content (YouTube Tutorials)</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The Tutorials section may display publicly available YouTube videos embedded using YouTube&apos;s official player.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                ListSmarter does not own, host, or endorse third-party YouTube content.
                Embedded videos are governed by YouTube&apos;s own Terms of Service and Privacy Policy.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When you play an embedded video, YouTube may collect data according to its own policies.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">Subscription Billing</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Subscriptions and in-app purchases are processed through Apple and RevenueCat.
                ListSmarter does not store your full payment card details.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Subscriptions can be managed or canceled at any time through your Apple ID account settings.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">Your Rights</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You may request access, correction, export, or deletion of your information at any time.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                To request deletion of your account and all associated stored media, email{" "}
                <a href="mailto:support@listsmarter.app" className="text-primary hover:underline">
                  support@listsmarter.app
                </a>.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">International Users</h2>
              <p className="text-muted-foreground leading-relaxed">
                By using ListSmarter, you understand that your information may be processed in the United States or other countries where our service providers operate.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">Children</h2>
              <p className="text-muted-foreground leading-relaxed">
                ListSmarter is not directed to children under 13, and we do not knowingly collect personal information from children.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">Etsy Trademark Notice</h2>
              <p className="text-muted-foreground leading-relaxed">
                &quot;Etsy&quot; is a trademark of Etsy, Inc.
                This application uses the Etsy API but is not endorsed, certified, or otherwise approved by Etsy, Inc.
                ListSmarter is independently built and operated by Ginger Blue LLC.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">Contact</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Questions about privacy or data handling?
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <a href="mailto:support@listsmarter.app" className="text-primary hover:underline">
                  support@listsmarter.app
                </a>
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold mb-4">Company Information</h2>
              <div className="rounded-xl border border-border bg-muted/30 p-6">
                <p className="font-semibold">Ginger Blue LLC</p>
                <p className="text-muted-foreground mt-1">[Business Mailing Address]</p>
                <p className="text-muted-foreground mt-1">
                  <a href="mailto:support@listsmarter.app" className="text-primary hover:underline">
                    support@listsmarter.app
                  </a>
                </p>
              </div>
            </section>

            <p className="text-sm text-primary mt-12">
              Effective April 24, 2026
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
