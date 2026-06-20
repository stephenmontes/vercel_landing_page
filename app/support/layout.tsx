import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Support - ListSmarter",
  description:
    "Get help with ListSmarter. Browse our FAQ, contact support, or access our help center.",
}

export default function SupportLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
