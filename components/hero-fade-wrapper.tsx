"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { cn } from "@/lib/utils"

interface HeroFadeWrapperProps {
  children: React.ReactNode
  className?: string
  fadeStart?: number // Percentage of viewport height where fade starts
  fadeEnd?: number // Percentage of viewport height where fade ends
  fadeIntensity?: number // How much to fade (0 = no fade, 1 = completely fade)
}

export function HeroFadeWrapper({ 
  children, 
  className,
  fadeStart = 0.2, // Start fading when 20% of viewport is scrolled
  fadeEnd = 0.8, // Complete fade when 80% of viewport is scrolled
  fadeIntensity = 0.8 // Fade to 20% opacity
}: HeroFadeWrapperProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [opacity, setOpacity] = useState(1)
  const [scale, setScale] = useState(1)
  const [blur, setBlur] = useState(0)

  const handleScroll = useCallback(() => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const viewportHeight = window.innerHeight
    const elementHeight = rect.height
    
    // Calculate scroll progress within the hero section
    const scrollProgress = Math.max(0, Math.min(1, -rect.top / (elementHeight * (fadeEnd - fadeStart))))
    
    // Apply easing for smoother animation
    const easedProgress = 1 - Math.pow(1 - scrollProgress, 2)
    
    // Calculate opacity (fade from 1 to fadeIntensity)
    const newOpacity = 1 - (easedProgress * (1 - fadeIntensity))
    setOpacity(newOpacity)
    
    // Add subtle scale effect
    const newScale = 1 - (easedProgress * 0.05) // Scale down by 5% max
    setScale(newScale)
    
    // Add subtle blur effect
    const newBlur = easedProgress * 2 // Blur up to 2px
    setBlur(newBlur)
  }, [fadeStart, fadeEnd, fadeIntensity])

  useEffect(() => {
    const throttledHandleScroll = () => {
      requestAnimationFrame(handleScroll)
    }

    window.addEventListener("scroll", throttledHandleScroll, { passive: true })
    handleScroll() // Initial call

    return () => {
      window.removeEventListener("scroll", throttledHandleScroll)
    }
  }, [handleScroll])

  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      style={{
        opacity,
        transform: `scale(${scale})`,
        filter: `blur(${blur}px)`,
        transition: "opacity 0.1s ease-out, transform 0.1s ease-out, filter 0.1s ease-out",
        willChange: "opacity, transform, filter",
      }}
    >
      {children}
    </div>
  )
} 