"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { LoadingIndicator } from "./loading-indicator"

interface PageTransitionProps {
  children: React.ReactNode
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname()
  const [isLoading, setIsLoading] = useState(false)
  const [previousPath, setPreviousPath] = useState(pathname)

  // Handle route changes with debouncing
  useEffect(() => {
    if (previousPath !== pathname) {
      setIsLoading(true)
      setPreviousPath(pathname)
      
      // Short delay to show loading indicator
      const timer = setTimeout(() => {
        setIsLoading(false)
      }, 100)
      
      return () => clearTimeout(timer)
    }
  }, [pathname, previousPath])

  // Smooth page transition variants
  const pageVariants = {
    initial: {
      opacity: 0,
      y: 12,
      scale: 0.99
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.35,
        ease: [0.4, 0.0, 0.2, 1],
        opacity: { duration: 0.25 },
        y: { duration: 0.35 },
        scale: { duration: 0.35 }
      }
    },
    exit: {
      opacity: 0,
      y: -12,
      scale: 0.99,
      transition: {
        duration: 0.25,
        ease: [0.4, 0.0, 0.2, 1]
      }
    }
  }

  return (
    <>
      <LoadingIndicator isLoading={isLoading} />
      <AnimatePresence 
        mode="wait" 
        initial={false}
        onExitComplete={() => setIsLoading(false)}
      >
        <motion.div
          key={pathname}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="w-full"
          style={{
            willChange: 'opacity, transform',
            transformOrigin: 'center top'
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  )
} 