"use client"

import { usePathname } from "next/navigation"

interface PageWrapperProps {
  children: React.ReactNode
}

export function PageWrapper({ children }: PageWrapperProps) {
  const pathname = usePathname()
  const isHomePage = pathname === "/"
  
  return (
    <div className={!isHomePage ? 'pt-24' : ''}>
      {children}
    </div>
  )
} 