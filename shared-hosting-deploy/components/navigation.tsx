"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, X, Settings, FolderOpen, FileText, Users, User, Mail } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Services", href: "/services", icon: Settings },
  { name: "Projects", href: "/projects", icon: FolderOpen },
  { name: "Clients", href: "/clients", icon: Users },
  { name: "About", href: "/about", icon: User },
  { name: "Contact", href: "/contact", icon: Mail },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  // Handle scroll effects for liquid glass
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const isScrolled = currentScrollY > 20
      setScrolled(isScrolled)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header 
      className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 ease-out"
    >
      {/* Main Navigation Container */}
      <div className={cn(
        "relative px-6 py-3 rounded-2xl transition-all duration-300 ease-out",
        "backdrop-blur-2xl border border-white/20 dark:border-white/10",
        "shadow-2xl shadow-black/10 dark:shadow-black/20",
        scrolled 
          ? "bg-white/25 dark:bg-black/25" 
          : "bg-white/15 dark:bg-black/15"
      )}>
        {/* Liquid Glass Inner Glow */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/10 via-white/5 to-white/10 dark:from-white/5 dark:via-transparent dark:to-white/5" />
        
        {/* Content Container */}
        <div className="relative flex items-center space-x-8">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className={cn(
              "w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300",
              "bg-gradient-to-br from-blue-500/90 to-purple-600/90",
              "shadow-lg shadow-blue-500/30 group-hover:shadow-xl group-hover:shadow-blue-500/40",
              "group-hover:scale-110 group-hover:rotate-3"
            )}>
             <span className="text-white font-bold text-sm tracking-wide">+</span>
            </div>
            <span className="font-semibold text-lg bg-gradient-to-r from-gray-900/90 to-gray-700/90 dark:from-white/90 dark:to-gray-300/90 bg-clip-text text-transparent">
              SAFR+
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const IconComponent = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200",
                    "hover:bg-white/30 dark:hover:bg-white/10 hover:shadow-lg hover:shadow-black/5",
                    "focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:ring-offset-2 focus:ring-offset-transparent",
                    "backdrop-blur-sm flex items-center space-x-2",
                    pathname === item.href 
                      ? "text-blue-600 dark:text-blue-400 bg-blue-500/20 dark:bg-blue-500/10 shadow-lg shadow-blue-500/20" 
                      : "text-gray-700/90 dark:text-gray-300/90 hover:text-gray-900 dark:hover:text-white"
                  )}
                >
                  <IconComponent className="h-4 w-4" />
                  <span>{item.name}</span>
                  {pathname === item.href && (
                    <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-500 dark:bg-blue-400 rounded-full animate-pulse" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <ThemeToggle />
            <Button 
              asChild
              className="bg-gradient-to-r from-blue-500/90 to-purple-600/90 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200 hover:scale-105 backdrop-blur-sm"
            >
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden items-center space-x-2">
            <ThemeToggle />
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="relative w-9 h-9 rounded-xl hover:bg-white/30 dark:hover:bg-white/10 transition-all duration-200 backdrop-blur-sm"
                >
                  <Menu className="h-4 w-4" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent 
                side="right" 
                className="w-[300px] sm:w-[400px] bg-white/95 dark:bg-black/95 backdrop-blur-2xl border-l border-white/20 dark:border-white/10"
              >
                <div className="flex flex-col space-y-2 mt-8">
                  {navigation.map((item) => {
                    const IconComponent = item.icon
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "text-lg font-medium transition-all duration-200 px-4 py-3 rounded-xl",
                          "hover:bg-white/30 dark:hover:bg-white/10 hover:shadow-lg hover:shadow-black/5",
                          "focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:ring-offset-2",
                          "backdrop-blur-sm flex items-center space-x-3",
                          pathname === item.href 
                            ? "text-blue-600 dark:text-blue-400 bg-blue-500/20 dark:bg-blue-500/10 shadow-lg shadow-blue-500/20" 
                            : "text-gray-700/90 dark:text-gray-300/90 hover:text-gray-900 dark:hover:text-white"
                        )}
                      >
                        <IconComponent className="h-5 w-5" />
                        <span>{item.name}</span>
                      </Link>
                    )
                  })}
                  <div className="pt-4 px-4">
                    <Button 
                      asChild 
                      className="w-full bg-gradient-to-r from-blue-500/90 to-purple-600/90 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200 backdrop-blur-sm"
                    >
                      <Link href="/contact" onClick={() => setIsOpen(false)}>
                        Get Started
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Liquid Glass Edge Highlights */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />
      </div>
    </header>
  )
}
