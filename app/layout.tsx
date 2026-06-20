import type { Metadata, Viewport } from "next"
import { Inter, Fraunces } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { CookieConsent } from "@/components/landing/cookie-consent"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
})

export const metadata: Metadata = {
  title: "ListSmarter — AI listing & social posting for Etsy sellers",
  description:
    "Generate Etsy listings, lifestyle photos, and social posts from one photo. Run multiple shops from one app.",
  icons: {
    icon: "/favicon.png?v=2",
    apple: "/favicon.png?v=2",
  },
  keywords: [
    "Etsy",
    "listing assistant",
    "AI",
    "social posting",
    "Etsy seller tools",
    "product listings",
    "ecommerce",
    "shop optimization",
    "Instagram",
    "TikTok",
    "Pinterest",
    "multi-shop",
  ],
  authors: [{ name: "ListSmarter" }],
  creator: "ListSmarter",
  publisher: "ListSmarter",
  metadataBase: new URL("https://listsmarter.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://listsmarter.app",
    siteName: "ListSmarter",
    title: "ListSmarter — AI listing & social posting for Etsy sellers",
    description:
      "Generate Etsy listings, lifestyle photos, and social posts from one photo. Run multiple shops from one app.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ListSmarter — AI listing & social posting for Etsy sellers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ListSmarter — AI listing & social posting for Etsy sellers",
    description:
      "Generate Etsy listings, lifestyle photos, and social posts from one photo. Run multiple shops from one app.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: "#2C4A3E",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${fraunces.variable}`}
    >
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <CookieConsent />
        </ThemeProvider>
      </body>
    </html>
  )
}
