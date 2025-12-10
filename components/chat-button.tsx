"use client"

import { MessageCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function ChatButton() {
  return (
    <Link
      href="https://answerly.chat/?0811f5aa-9152-418e-ad2a-c996f24bcca9"
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-6 right-6 z-50",
        "sm:bottom-6 sm:right-6",
        "transition-all duration-300 hover:scale-110"
      )}
    >
      <Button
        size="lg"
        className={cn(
          "rounded-full shadow-lg hover:shadow-xl",
          "bg-gradient-to-r from-primary to-primary/80",
          "text-primary-foreground",
          "h-14 w-14 p-0",
          "flex items-center justify-center",
          "animate-pulse hover:animate-none"
        )}
        aria-label="Chat with AI"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    </Link>
  )
}

