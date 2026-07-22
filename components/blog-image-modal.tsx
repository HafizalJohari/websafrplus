"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { ZoomIn } from "lucide-react"

interface BlogImageModalProps {
  src: string
  alt: string
  className?: string
}

export function BlogImageModal({ src, alt, className = "" }: BlogImageModalProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <div className="relative group cursor-pointer">
          <img
            src={src}
            alt={alt}
            className={`${className} transition-transform duration-300 group-hover:scale-105`}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="bg-white/90 dark:bg-gray-800/90 rounded-full p-3 shadow-lg">
              <ZoomIn className="w-6 h-6 text-gray-900 dark:text-gray-100" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-sm font-medium bg-black/60 px-3 py-1 rounded-full">
              Click to view full image
            </span>
          </div>
        </div>
      </DialogTrigger>
      <DialogContent className="max-w-7xl w-[95vw] h-[95vh] p-0 bg-transparent border-0">
        <div className="relative w-full h-full flex items-center justify-center">
          <img
            src={src}
            alt={alt}
            className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg"
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}

