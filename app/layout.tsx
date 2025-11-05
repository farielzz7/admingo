import type React from "react"
import type { Metadata } from "next"
import { Inter, Outfit } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const interFont = Inter({ subsets: ["latin"], variable: "--font-sans" })
const outfitFont = Outfit({ subsets: ["latin"], variable: "--font-heading" })

export const metadata: Metadata = {
  title: "Travel Admin Dashboard",
  description: "Modern admin panel for travel platform management",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${interFont.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
