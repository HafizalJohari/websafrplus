import { ReactNode } from "react"

interface BlogLayoutProps {
  children: ReactNode
  className?: string
}

export function BlogLayout({ children, className = "" }: BlogLayoutProps) {
  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900/20 ${className}`}>
      {children}
    </div>
  )
}

export function BlogContainer({ children, className = "" }: BlogLayoutProps) {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  )
}

export function BlogSection({ children, className = "" }: BlogLayoutProps) {
  return (
    <section className={`py-16 ${className}`}>
      {children}
    </section>
  )
} 