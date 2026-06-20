import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Features | ListSmarter - AI-Powered Etsy Listing Assistant",
  description:
    "Discover all the powerful features of ListSmarter: AI listing generator, keyword optimizer, photo enhancer, pricing assistant, analytics, and more.",
  openGraph: {
    title: "Features | ListSmarter - AI-Powered Etsy Listing Assistant",
    description:
      "Discover all the powerful features of ListSmarter: AI listing generator, keyword optimizer, photo enhancer, pricing assistant, analytics, and more.",
    type: "website",
  },
}

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
