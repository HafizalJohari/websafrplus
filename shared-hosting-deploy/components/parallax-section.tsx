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

export function ParallaxSection({ children, speed = 0.5, className, fadeEffect = false }: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const rafId = useRef<number | null>(null)
  const [offset, setOffset] = useState(0)
  const [opacity, setOpacity] = useState(1)
  const [isInView, setIsInView] = useState(false)

  const handleScroll = useCallback(() => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const scrolled = window.pageYOffset || document.documentElement.scrollTop
    const viewportHeight = window.innerHeight
    
    // Calculate parallax offset with smooth easing
    const elementTop = rect.top + scrolled
    const elementCenter = elementTop + rect.height / 2
    const viewportCenter = scrolled + viewportHeight / 2
    const distanceFromCenter = viewportCenter - elementCenter
    const rate = distanceFromCenter * speed
    
    // Smooth interpolation for better performance
    setOffset(rate)

    // Enhanced fade effect with smooth easing
    if (fadeEffect) {
      const fadeStart = elementTop - viewportHeight * 0.3
      const fadeEnd = elementTop + rect.height + viewportHeight * 0.3
      const fadeDistance = fadeEnd - fadeStart
      const fadeProgress = Math.max(0, Math.min(1, (scrolled - fadeStart) / fadeDistance))
      
      // Smooth fade with cubic easing
      const easedProgress = 1 - Math.pow(1 - fadeProgress, 3)
      const fadeOpacity = Math.sin(easedProgress * Math.PI) * 0.6 + 0.4
      setOpacity(fadeOpacity)
    }
  }, [speed, fadeEffect])

  useEffect(() => {
    // Intersection observer for better performance
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      {
        threshold: 0.1,
        rootMargin: "100px 0px -100px 0px",
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    // Use requestAnimationFrame for smooth 60fps scrolling
    const handleScrollOptimized = () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current)
      }
      
      rafId.current = requestAnimationFrame(() => {
        if (isInView || (ref.current && Math.abs(ref.current.getBoundingClientRect().top) < window.innerHeight * 2)) {
          handleScroll()
        }
      })
    }

    window.addEventListener("scroll", handleScrollOptimized, { passive: true })
    handleScroll() // Initial call

    return () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current)
      }
      window.removeEventListener("scroll", handleScrollOptimized)
      observer.disconnect()
    }
  }, [handleScroll, isInView])

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={{
        transform: `translate3d(0, ${offset}px, 0)`,
        opacity: fadeEffect ? opacity : 1,
        transition: "none",
        willChange: "transform",
        backfaceVisibility: "hidden",
        perspective: "1000px",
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
  const rafId = useRef<number | null>(null)
  const [offset, setOffset] = useState(0)
  const [opacity, setOpacity] = useState(1)
  const [scale, setScale] = useState(1)
  const [isInView, setIsInView] = useState(false)

  const handleScroll = useCallback(() => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const scrolled = window.pageYOffset || document.documentElement.scrollTop
    const viewportHeight = window.innerHeight
    const elementTop = rect.top + scrolled
    const elementHeight = rect.height

    // Calculate parallax offset with smooth easing
    const elementCenter = elementTop + elementHeight / 2
    const viewportCenter = scrolled + viewportHeight / 2
    const distanceFromCenter = viewportCenter - elementCenter
    const rate = distanceFromCenter * speed
    setOffset(rate)

    // Enhanced fade and scale effects with smooth easing
    const fadeStart = elementTop - viewportHeight * 0.5
    const fadeEnd = elementTop + elementHeight + viewportHeight * 0.5
    const fadeDistance = fadeEnd - fadeStart
    const fadeProgress = Math.max(0, Math.min(1, (scrolled - fadeStart) / fadeDistance))

    // Smooth fade effect with cubic easing
    const easedProgress = 1 - Math.pow(1 - fadeProgress, 2)
    const fadeOpacity = Math.sin(easedProgress * Math.PI) * (1 - fadeIntensity) + fadeIntensity
    setOpacity(fadeOpacity)

    // Subtle scale effect with smooth animation
    const scaleEffect = Math.sin(easedProgress * Math.PI) * 0.05 + 0.98
    setScale(scaleEffect)
  }, [speed, fadeIntensity])

  useEffect(() => {
    // Intersection observer for better performance
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      {
        threshold: 0.1,
        rootMargin: "150px 0px -150px 0px",
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    // Use requestAnimationFrame for smooth 60fps scrolling
    const handleScrollOptimized = () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current)
      }
      
      rafId.current = requestAnimationFrame(() => {
        if (isInView || (ref.current && Math.abs(ref.current.getBoundingClientRect().top) < window.innerHeight * 2.5)) {
          handleScroll()
        }
      })
    }

    window.addEventListener("scroll", handleScrollOptimized, { passive: true })
    handleScroll() // Initial call

    return () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current)
      }
      window.removeEventListener("scroll", handleScrollOptimized)
      observer.disconnect()
    }
  }, [handleScroll, isInView])

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={{
        transform: `translate3d(0, ${offset}px, 0) scale(${scale})`,
        opacity,
        transition: "none",
        willChange: "opacity, transform",
        backfaceVisibility: "hidden",
        perspective: "1000px",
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
