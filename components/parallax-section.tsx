"use client"

import type React from "react"
import { useEffect, useRef, useState, useCallback } from "react"
import { cn } from "@/lib/utils"

interface ParallaxSectionProps {
  children: React.ReactNode
  speed?: number
  className?: string
  fadeEffect?: boolean
}

// Detect mobile device
const isMobileDevice = () => {
  if (typeof window === "undefined") return false
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768
}

export function ParallaxSection({ children, speed = 0.5, className, fadeEffect = false }: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)
  const [opacity, setOpacity] = useState(1)
  const [isInView, setIsInView] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(isMobileDevice())
  }, [])

  const handleScroll = useCallback(() => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const scrolled = window.pageYOffset || window.scrollY || document.documentElement.scrollTop
    const viewportHeight = window.innerHeight
    
    // On mobile, reduce parallax intensity significantly or disable
    const mobileSpeed = isMobile ? speed * 0.1 : speed
    
    // Calculate parallax offset with improved precision
    const elementTop = rect.top + scrolled
    const elementCenter = elementTop + rect.height / 2
    const viewportCenter = scrolled + viewportHeight / 2
    const distanceFromCenter = viewportCenter - elementCenter
    const rate = distanceFromCenter * mobileSpeed
    setOffset(rate)

    // Enhanced fade effect with intersection observer
    if (fadeEffect) {
      const fadeStart = elementTop - viewportHeight * 0.4
      const fadeEnd = elementTop + rect.height + viewportHeight * 0.4
      const fadeDistance = fadeEnd - fadeStart
      const fadeProgress = Math.max(0, Math.min(1, (scrolled - fadeStart) / fadeDistance))
      
      // Smooth fade with easing
      const easedProgress = 1 - Math.pow(1 - fadeProgress, 2)
      const fadeOpacity = Math.sin(easedProgress * Math.PI) * 0.7 + 0.3
      setOpacity(fadeOpacity)
    }
  }, [speed, fadeEffect, isMobile])

  useEffect(() => {
    // On mobile, disable parallax for better performance
    if (isMobile && !fadeEffect) {
      return
    }

    // Intersection observer for better performance
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      {
        threshold: 0.1,
        rootMargin: isMobile ? "50px 0px -50px 0px" : "100px 0px -100px 0px",
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    // Throttle scroll events more aggressively on mobile
    let rafId: number | null = null
    let lastScrollTime = 0
    const throttleDelay = isMobile ? 16 : 0 // ~60fps on mobile, immediate on desktop

    const handleScrollOptimized = () => {
      const now = Date.now()
      if (now - lastScrollTime < throttleDelay && rafId) {
        return
      }
      lastScrollTime = now

      if (rafId) {
        cancelAnimationFrame(rafId)
      }
      
      rafId = requestAnimationFrame(() => {
        if (isInView || (ref.current && Math.abs(ref.current.getBoundingClientRect().top) < window.innerHeight * 2)) {
          handleScroll()
        }
      })
    }

    window.addEventListener("scroll", handleScrollOptimized, { passive: true })
    window.addEventListener("touchmove", handleScrollOptimized, { passive: true })
    handleScroll() // Initial call

    return () => {
      window.removeEventListener("scroll", handleScrollOptimized)
      window.removeEventListener("touchmove", handleScrollOptimized)
      if (rafId) {
        cancelAnimationFrame(rafId)
      }
      observer.disconnect()
    }
  }, [handleScroll, isInView, isMobile, fadeEffect])

  return (
    <div
      ref={ref}
      className={cn("smooth-parallax", className)}
      style={{
        transform: isMobile && !fadeEffect ? "none" : `translate3d(0, ${offset}px, 0)`,
        opacity: fadeEffect ? opacity : 1,
        transition: fadeEffect ? "opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)" : isMobile ? "none" : "transform 0.1s ease-out",
        willChange: isMobile && !fadeEffect ? "auto" : fadeEffect ? "opacity, transform" : "transform",
      }}
    >
      {children}
    </div>
  )
}

interface ParallaxTextProps {
  children: React.ReactNode
  speed?: number
  className?: string
  fadeIntensity?: number
}

export function ParallaxText({ children, speed = 0.5, className, fadeIntensity = 0.5 }: ParallaxTextProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)
  const [opacity, setOpacity] = useState(1)
  const [scale, setScale] = useState(1)
  const [isInView, setIsInView] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(isMobileDevice())
  }, [])

  const handleScroll = useCallback(() => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const scrolled = window.pageYOffset || window.scrollY || document.documentElement.scrollTop
    const viewportHeight = window.innerHeight
    const elementTop = rect.top + scrolled
    const elementHeight = rect.height

    // On mobile, reduce parallax intensity significantly
    const mobileSpeed = isMobile ? speed * 0.1 : speed

    // Calculate parallax offset with improved precision
    const elementCenter = elementTop + elementHeight / 2
    const viewportCenter = scrolled + viewportHeight / 2
    const distanceFromCenter = viewportCenter - elementCenter
    const rate = distanceFromCenter * mobileSpeed
    setOffset(rate)

    // Enhanced fade and scale effects
    const fadeStart = elementTop - viewportHeight * 0.6
    const fadeEnd = elementTop + elementHeight + viewportHeight * 0.6
    const fadeDistance = fadeEnd - fadeStart
    const fadeProgress = Math.max(0, Math.min(1, (scrolled - fadeStart) / fadeDistance))

    // Smooth fade effect with easing
    const easedProgress = 1 - Math.pow(1 - fadeProgress, 2)
    const fadeOpacity = Math.sin(easedProgress * Math.PI) * (1 - fadeIntensity) + fadeIntensity
    setOpacity(fadeOpacity)

    // Subtle scale effect (disabled on mobile)
    const scaleEffect = isMobile ? 1 : Math.sin(easedProgress * Math.PI) * 0.03 + 0.99
    setScale(scaleEffect)
  }, [speed, fadeIntensity, isMobile])

  useEffect(() => {
    // Intersection observer for better performance
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      {
        threshold: 0.1,
        rootMargin: isMobile ? "50px 0px -50px 0px" : "150px 0px -150px 0px",
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    // Throttle scroll events more aggressively on mobile
    let rafId: number | null = null
    let lastScrollTime = 0
    const throttleDelay = isMobile ? 16 : 0

    const handleScrollOptimized = () => {
      const now = Date.now()
      if (now - lastScrollTime < throttleDelay && rafId) {
        return
      }
      lastScrollTime = now

      if (rafId) {
        cancelAnimationFrame(rafId)
      }
      
      rafId = requestAnimationFrame(() => {
        if (isInView || (ref.current && Math.abs(ref.current.getBoundingClientRect().top) < window.innerHeight * 2.5)) {
          handleScroll()
        }
      })
    }

    window.addEventListener("scroll", handleScrollOptimized, { passive: true })
    window.addEventListener("touchmove", handleScrollOptimized, { passive: true })
    handleScroll() // Initial call

    return () => {
      window.removeEventListener("scroll", handleScrollOptimized)
      window.removeEventListener("touchmove", handleScrollOptimized)
      if (rafId) {
        cancelAnimationFrame(rafId)
      }
      observer.disconnect()
    }
  }, [handleScroll, isInView, isMobile])

  return (
    <div
      ref={ref}
      className={cn("smooth-parallax", className)}
      style={{
        transform: isMobile ? "none" : `translate3d(0, ${offset}px, 0) scale(${scale})`,
        opacity,
        transition: isMobile ? "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1)" : "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        willChange: isMobile ? "opacity" : "opacity, transform",
      }}
    >
      {children}
    </div>
  )
}

// Enhanced fade-in section with better intersection observer
interface FadeInSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
  direction?: "up" | "down" | "left" | "right"
}

export function FadeInSection({ 
  children, 
  className, 
  delay = 0, 
  duration = 0.6,
  direction = "up" 
}: FadeInSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay * 1000)
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [delay])

  const getTransform = () => {
    if (!isVisible) {
      switch (direction) {
        case "up":
          return "translateY(30px)"
        case "down":
          return "translateY(-30px)"
        case "left":
          return "translateX(30px)"
        case "right":
          return "translateX(-30px)"
        default:
          return "translateY(30px)"
      }
    }
    return "translateY(0)"
  }

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        transition: `opacity ${duration}s cubic-bezier(0.4, 0, 0.2, 1), transform ${duration}s cubic-bezier(0.4, 0, 0.2, 1)`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  )
}
