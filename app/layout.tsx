import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageLoader } from "@/components/page-loader"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Desa Ngombakan - Website Resmi",
  description: "Website resmi Desa Ngombakan, Kabupaten Sukoharjo",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={`${inter.className} overflow-x-hidden`}>
        <PageLoader />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
