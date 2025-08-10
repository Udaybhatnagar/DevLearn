import type { Metadata } from "next"
import { Inter } from 'next/font/google'
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import RouteTransition from "@/components/route-transition"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "DevLearn — Learn. Build. Grow.",
  description: "A modern developer learning & resource platform.",
  metadataBase: new URL("https://devlearn.local"),
    generator: 'v0.dev'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-background text-foreground`}>
        <div className="flex min-h-[100dvh] flex-col">
          <Navbar />
          <RouteTransition>
            <main className="flex-1">{children}</main>
          </RouteTransition>
          <Footer />
        </div>
      </body>
    </html>
  )
}
