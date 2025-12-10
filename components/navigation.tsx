"use client"

import { Blocks, CircleUser, ScanEye, FolderOpen } from "lucide-react"
import { NavBar } from "@/components/ui/tubelight-navbar"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"

const navigation = [
  { name: "Services", url: "/services", icon: Blocks },
  { name: "About", url: "/about", icon: ScanEye },
  { name: "Projects", url: "/projects", icon: FolderOpen },
  { name: "Contact", url: "/contact", icon: CircleUser },
]

export function Navigation() {
  const logo = (
    <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
      <span className="font-bold text-lg text-primary">SAFR+</span>
    </Link>
  )

  return (
    <>
      <NavBar items={navigation} logo={logo} />
      <div className="fixed top-6 right-6 z-50 sm:block hidden">
        <ThemeToggle />
      </div>
      <div className="fixed bottom-24 right-6 z-50 sm:hidden block">
        <ThemeToggle />
      </div>
    </>
  )
}
