import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MultiRecruitment - IT Career Placement & Training",
  description:
    "Transform your career with MultiRecruitment. Expert training and placement support in Data Science, Cybersecurity, AI/ML, and more. 90% placement success rate.",
  keywords:
    "IT training, career placement, data science, cybersecurity, AI machine learning, frontend development, backend development, job placement",
  authors: [{ name: "MultiRecruitment" }],
  openGraph: {
    title: "MultiRecruitment - IT Career Placement & Training",
    description: "Transform your career with expert IT training and guaranteed placement support.",
    type: "website",
    locale: "en_US",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
