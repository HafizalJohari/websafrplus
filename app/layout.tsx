import type React from "react"
import type { Metadata } from "next"
import { Open_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageWrapper } from "@/components/page-wrapper"

const openSans = Open_Sans({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SAFR+ | Building Smarter Software, Faster",
  description:
    "SAFR+ is a software powerhouse specializing in AI automation, modern app development, and seamless system integration. We transform ideas into powerful digital solutions.",
  keywords: ["software development", "AI automation", "app development", "system integration", "web design", "SAFR+"],
  generator: 'v0.dev'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={openSans.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen">
            <Navigation />
            <main className="flex-1">
              <PageWrapper>
                {children}
              </PageWrapper>
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
