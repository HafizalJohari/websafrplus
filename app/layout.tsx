import type React from "react"
import type { Metadata } from "next"
import { Open_Sans } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageWrapper } from "@/components/page-wrapper"
import { PageTransition } from "@/components/page-transition"
import { Toaster } from "@/components/ui/toaster"

const openSans = Open_Sans({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SAFR+ | Building Smarter Software, Faster",
  description:
    "SAFR+ is a software powerhouse specializing in AI automation, modern app development, and seamless system integration. We transform ideas into powerful digital solutions.",
  keywords: ["software development", "AI automation", "app development", "system integration", "web design", "SAFR+"],
  generator: 'v0.dev',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/favicon.svg',
  },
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
                <PageTransition>
                  {children}
                </PageTransition>
              </PageWrapper>
            </main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
        <Script
          id="answerly-instant-embed"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `(function(f,n) { n = document.createElement('script'); n.src = 'https://fcdn.answerly.io/fn.js'; n.setAttribute('data-companyId', f); document.getElementsByTagName('html')[0].insertAdjacentElement('beforeend', n); })('4e0fbb84-7a14-46ac-a164-253be37e8a88');`,
          }}
        />
      </body>
    </html>
  )
}
