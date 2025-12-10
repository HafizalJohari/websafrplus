"use client"

import { motion } from "framer-motion"

interface LoadingIndicatorProps {
  isLoading: boolean
}

export function LoadingIndicator({ isLoading }: LoadingIndicatorProps) {
  if (!isLoading) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed top-0 left-0 right-0 z-[60] pointer-events-none"
    >
      <div className="h-0.5 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10 backdrop-blur-sm">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500/60 via-purple-500/60 to-blue-500/60"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{
            duration: 0.6,
            ease: "easeInOut"
          }}
        />
      </div>
    </motion.div>
  )
} 