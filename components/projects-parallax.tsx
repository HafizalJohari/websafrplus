"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { cn } from "@/lib/utils"

// Detect mobile device
const isMobileDevice = () => {
  if (typeof window === "undefined") return false
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768
}

interface ProjectsParallaxProps {
  children: React.ReactNode
  className?: string
  backgroundSpeed?: number
  contentSpeed?: number
  cardSpeed?: number
}

export function ProjectsParallax({ 
  children, 
  className,
  backgroundSpeed = 0.3,
  contentSpeed = 0.1,
  cardSpeed = 0.2
}: ProjectsParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [backgroundOffset, setBackgroundOffset] = useState(0)
  const [contentOffset, setContentOffset] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(isMobileDevice())
  }, [])

  const handleScroll = useCallback(() => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const scrolled = window.pageYOffset || window.scrollY || document.documentElement.scrollTop
    const viewportHeight = window.innerHeight
    
    // On mobile, disable parallax for better performance
    if (isMobile) {
      setBackgroundOffset(0)
      setContentOffset(0)
      return
    }
    
    // Calculate parallax offsets
    const elementTop = rect.top + scrolled
    const elementCenter = elementTop + rect.height / 2
    const viewportCenter = scrolled + viewportHeight / 2
    const distanceFromCenter = viewportCenter - elementCenter
    
    // Background parallax (moves slower)
    const backgroundRate = distanceFromCenter * backgroundSpeed
    setBackgroundOffset(backgroundRate)
    
    // Content parallax (moves slightly)
    const contentRate = distanceFromCenter * contentSpeed
    setContentOffset(contentRate)
  }, [backgroundSpeed, contentSpeed, isMobile])

  useEffect(() => {
    // On mobile, don't set up scroll listeners
    if (isMobile) {
      return
    }

    let rafId: number | null = null
    let lastScrollTime = 0
    const throttleDelay = 0

    const throttledHandleScroll = () => {
      const now = Date.now()
      if (now - lastScrollTime < throttleDelay && rafId) {
        return
      }
      lastScrollTime = now

      if (rafId) {
        cancelAnimationFrame(rafId)
      }
      rafId = requestAnimationFrame(handleScroll)
    }

    window.addEventListener("scroll", throttledHandleScroll, { passive: true })
    handleScroll() // Initial call

    return () => {
      window.removeEventListener("scroll", throttledHandleScroll)
      if (rafId) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [handleScroll, isMobile])

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden", className)}
    >
      {/* Background Parallax Layer */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5 smooth-parallax"
        style={{
          transform: isMobile ? "none" : `translate3d(0, ${backgroundOffset}px, 0)`,
          willChange: isMobile ? "auto" : "transform",
        }}
      />
      
      {/* Content Layer */}
      <div
        className="relative z-10 smooth-parallax"
        style={{
          transform: isMobile ? "none" : `translate3d(0, ${contentOffset}px, 0)`,
          willChange: isMobile ? "auto" : "transform",
        }}
      >
        {children}
      </div>
      
      {/* Decorative Parallax Elements */}
      <div 
        className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl smooth-parallax"
        style={{
          transform: isMobile ? "none" : `translate3d(0, ${backgroundOffset * 0.5}px, 0)`,
          willChange: isMobile ? "auto" : "transform",
        }}
      />
      <div 
        className="absolute bottom-20 right-10 w-24 h-24 bg-secondary/5 rounded-full blur-xl smooth-parallax"
        style={{
          transform: isMobile ? "none" : `translate3d(0, ${backgroundOffset * 0.7}px, 0)`,
          willChange: isMobile ? "auto" : "transform",
        }}
      />
      <div 
        className="absolute top-1/2 left-1/3 w-16 h-16 bg-accent/5 rounded-full blur-lg smooth-parallax"
        style={{
          transform: isMobile ? "none" : `translate3d(0, ${backgroundOffset * 0.3}px, 0)`,
          willChange: isMobile ? "auto" : "transform",
        }}
      />
    </div>
  )
}

interface ParallaxCardProps {
  children: React.ReactNode
  className?: string
  index: number
  speed?: number
}

export function ParallaxCard({ 
  children, 
  className, 
  index, 
  speed = 0.15 
}: ParallaxCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(isMobileDevice())
  }, [])

  const handleScroll = useCallback(() => {
    if (!ref.current) return

    // On mobile, disable parallax for better performance
    if (isMobile) {
      setOffset(0)
      return
    }

    const rect = ref.current.getBoundingClientRect()
    const scrolled = window.pageYOffset || window.scrollY || document.documentElement.scrollTop
    const viewportHeight = window.innerHeight
    
    const elementTop = rect.top + scrolled
    const elementCenter = elementTop + rect.height / 2
    const viewportCenter = scrolled + viewportHeight / 2
    const distanceFromCenter = viewportCenter - elementCenter
    
    // Each card moves at a slightly different speed
    const cardSpeed = speed + (index * 0.02)
    const rate = distanceFromCenter * cardSpeed
    setOffset(rate)
  }, [speed, index, isMobile])

  useEffect(() => {
    // On mobile, don't set up scroll listeners
    if (isMobile) {
      return
    }

    let rafId: number | null = null
    let lastScrollTime = 0
    const throttleDelay = 0

    const throttledHandleScroll = () => {
      const now = Date.now()
      if (now - lastScrollTime < throttleDelay && rafId) {
        return
      }
      lastScrollTime = now

      if (rafId) {
        cancelAnimationFrame(rafId)
      }
      rafId = requestAnimationFrame(handleScroll)
    }

    window.addEventListener("scroll", throttledHandleScroll, { passive: true })
    handleScroll() // Initial call

    return () => {
      window.removeEventListener("scroll", throttledHandleScroll)
      if (rafId) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [handleScroll, isMobile])

  return (
    <div
      ref={ref}
      className={cn("smooth-parallax", className)}
      style={{
        transform: isMobile ? "none" : `translate3d(0, ${offset}px, 0)`,
        willChange: isMobile ? "auto" : "transform",
        transition: isMobile ? "none" : "transform 0.1s ease-out",
      }}
    >
      {children}
    </div>
  )
} 