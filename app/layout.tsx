import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Mohit Kumar - Java Backend Developer | Spring Boot | Microservices",
  description:
    "Portfolio of Mohit Kumar, a Java Backend Developer specializing in Spring Boot, Microservices, Kafka, and distributed systems. Building scalable enterprise backend applications.",
  keywords: [
    "Java Developer",
    "Backend Engineer",
    "Spring Boot",
    "Microservices",
    "Kafka",
    "MySQL",
    "Spring Security",
    "Portfolio",
  ],
  authors: [{ name: "Mohit Kumar" }],
  creator: "Mohit Kumar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mohitkumar.dev",
    title: "Mohit Kumar - Java Backend Developer",
    description: "Designing scalable microservices and building enterprise backend systems.",
    siteName: "Mohit Kumar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohit Kumar - Java Backend Developer",
    description: "Designing scalable microservices and building enterprise backend systems.",
  },
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
