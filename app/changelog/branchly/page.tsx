"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, GitBranch, Plus, Bug, Zap, Shield, Users, ExternalLink } from "lucide-react"
import Image from "next/image"
import { BackgroundBeams } from "@/components/ui/background-beams"
import Link from "next/link"

export default function BranchlyChangelogPage() {
  const changelog = [
    {
      version: "v2.1.0",
      date: "2024-01-10",
      type: "minor",
      title: "Enhanced Analytics & Social Integration",
      description: "Advanced analytics dashboard and improved social media integration features.",
      changes: [
        { type: "feature", text: "Added real-time visitor analytics with heatmaps" },
        { type: "feature", text: "Implemented social media preview customization" },
        { type: "feature", text: "Added Instagram story integration" },
        { type: "improvement", text: "Enhanced QR code generation with custom branding" },
        { type: "improvement", text: "Optimized page loading speed by 35%" },
      ]
    },
    {
      version: "v2.0.5",
      date: "2024-01-05",
      type: "patch",
      title: "Security & Performance Updates",
      description: "Critical security patches and performance optimizations.",
      changes: [
        { type: "security", text: "Updated authentication system with 2FA support" },
        { type: "fix", text: "Resolved theme customization issues on mobile devices" },
        { type: "fix", text: "Fixed analytics data export functionality" },
        { type: "improvement", text: "Enhanced mobile responsiveness" },
      ]
    },
    {
      version: "v2.0.0",
      date: "2023-12-20",
      type: "major",
      title: "Complete Platform Redesign",
      description: "Major platform overhaul with new features and improved user experience.",
      changes: [
        { type: "feature", text: "Completely redesigned user interface" },
        { type: "feature", text: "Added AI-powered theme suggestions" },
        { type: "feature", text: "Implemented advanced link scheduling" },
        { type: "feature", text: "Added team collaboration features" },
        { type: "feature", text: "Introduced custom domain support" },
        { type: "improvement", text: "Enhanced mobile app experience" },
        { type: "improvement", text: "Improved SEO optimization tools" },
      ]
    },
    {
      version: "v1.9.0",
      date: "2023-12-05",
      type: "minor",
      title: "Advanced Customization & Integrations",
      description: "Enhanced customization options and third-party integrations.",
      changes: [
        { type: "feature", text: "Added custom CSS/JS injection support" },
        { type: "feature", text: "Integrated with popular email marketing platforms" },
        { type: "feature", text: "Added Google Analytics integration" },
        { type: "feature", text: "Implemented A/B testing for themes" },
        { type: "improvement", text: "Enhanced theme marketplace" },
      ]
    },
    {
      version: "v1.8.0",
      date: "2023-11-20",
      type: "minor",
      title: "E-commerce Integration",
      description: "Added e-commerce features and payment processing capabilities.",
      changes: [
        { type: "feature", text: "Integrated Stripe payment processing" },
        { type: "feature", text: "Added product showcase widgets" },
        { type: "feature", text: "Implemented inventory tracking" },
        { type: "feature", text: "Added order management system" },
        { type: "improvement", text: "Enhanced checkout experience" },
      ]
    },
    {
      version: "v1.7.0",
      date: "2023-11-05",
      type: "minor",
      title: "Content Management & Scheduling",
      description: "Advanced content management and scheduling capabilities.",
      changes: [
        { type: "feature", text: "Added content scheduling system" },
        { type: "feature", text: "Implemented content templates library" },
        { type: "feature", text: "Added bulk link management" },
        { type: "feature", text: "Introduced content approval workflows" },
        { type: "improvement", text: "Enhanced content editor" },
      ]
    },
    {
      version: "v1.6.0",
      date: "2023-10-20",
      type: "minor",
      title: "Mobile Application",
      description: "Native mobile applications for iOS and Android platforms.",
      changes: [
        { type: "feature", text: "Released iOS mobile application" },
        { type: "feature", text: "Released Android mobile application" },
        { type: "feature", text: "Added offline editing capabilities" },
        { type: "feature", text: "Implemented push notifications" },
        { type: "improvement", text: "Enhanced mobile user experience" },
      ]
    },
    {
      version: "v1.5.0",
      date: "2023-10-05",
      type: "minor",
      title: "Advanced Analytics",
      description: "Comprehensive analytics and reporting features.",
      changes: [
        { type: "feature", text: "Added detailed visitor analytics" },
        { type: "feature", text: "Implemented click tracking and heatmaps" },
        { type: "feature", text: "Added conversion tracking" },
        { type: "feature", text: "Introduced automated reporting" },
        { type: "improvement", text: "Enhanced data visualization" },
      ]
    },
    {
      version: "v1.4.0",
      date: "2023-09-20",
      type: "minor",
      title: "Theme Marketplace",
      description: "Extensive theme marketplace with customization options.",
      changes: [
        { type: "feature", text: "Launched theme marketplace" },
        { type: "feature", text: "Added theme customization tools" },
        { type: "feature", text: "Implemented theme preview system" },
        { type: "feature", text: "Added premium theme subscriptions" },
        { type: "improvement", text: "Enhanced theme editor interface" },
      ]
    },
    {
      version: "v1.3.0",
      date: "2023-09-05",
      type: "minor",
      title: "Social Media Integration",
      description: "Enhanced social media integration and sharing features.",
      changes: [
        { type: "feature", text: "Added social media auto-posting" },
        { type: "feature", text: "Implemented social media analytics" },
        { type: "feature", text: "Added social media scheduling" },
        { type: "feature", text: "Introduced social media templates" },
        { type: "improvement", text: "Enhanced social sharing options" },
      ]
    },
    {
      version: "v1.2.0",
      date: "2023-08-20",
      type: "minor",
      title: "QR Code & Link Management",
      description: "Advanced QR code generation and link management features.",
      changes: [
        { type: "feature", text: "Added custom QR code generation" },
        { type: "feature", text: "Implemented link tracking and analytics" },
        { type: "feature", text: "Added link expiration settings" },
        { type: "feature", text: "Introduced link password protection" },
        { type: "improvement", text: "Enhanced link organization" },
      ]
    },
    {
      version: "v1.1.0",
      date: "2023-08-05",
      type: "minor",
      title: "User Experience Improvements",
      description: "Enhanced user interface and experience features.",
      changes: [
        { type: "feature", text: "Added drag-and-drop link organization" },
        { type: "feature", text: "Implemented quick link creation" },
        { type: "feature", text: "Added link categories and tags" },
        { type: "feature", text: "Introduced link search functionality" },
        { type: "improvement", text: "Enhanced mobile responsiveness" },
      ]
    },
    {
      version: "v1.0.0",
      date: "2023-07-20",
      type: "major",
      title: "Initial Release",
      description: "Foundation release with core link-in-bio functionality.",
      changes: [
        { type: "feature", text: "Basic link-in-bio page creation" },
        { type: "feature", text: "User authentication and profiles" },
        { type: "feature", text: "Simple theme customization" },
        { type: "feature", text: "Basic analytics dashboard" },
        { type: "feature", text: "Social media integration" },
      ]
    },
  ]

  const getChangeIcon = (type: string) => {
    switch (type) {
      case "feature": return <Plus className="h-4 w-4 text-green-500" />
      case "improvement": return <Zap className="h-4 w-4 text-blue-500" />
      case "fix": return <Bug className="h-4 w-4 text-red-500" />
      case "security": return <Shield className="h-4 w-4 text-purple-500" />
      default: return <Plus className="h-4 w-4 text-gray-500" />
    }
  }

  const getChangeBadgeVariant = (type: string) => {
    switch (type) {
      case "feature": return "default"
      case "improvement": return "secondary"
      case "fix": return "destructive"
      case "security": return "outline"
      default: return "secondary"
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Beams */}
      <div className="relative h-[40rem] w-full flex flex-col items-center justify-center antialiased overflow-hidden">
        <div className="max-w-2xl mx-auto p-4 relative z-10">
          <div className="flex items-center justify-center mb-4">
            <Link href="/changelog">
              <Button variant="ghost" size="sm" className="mr-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Changelog
              </Button>
            </Link>
          </div>
          <h1 className="text-4xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-muted-foreground text-center">
            Branchly
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-center">
            Link-in-bio Platform - Complete changelog and version history
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <Badge variant="outline" className="font-mono">v2.1.0</Badge>
            <Badge variant="default">Live</Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Last updated: {new Date("2024-01-10").toLocaleDateString()}
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 mt-4">
            <Button variant="outline" size="sm">
              <ExternalLink className="h-4 w-4 mr-2" />
              View Live
            </Button>
          </div>
        </div>
        <BackgroundBeams />
      </div>

      {/* Changelog Content */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {changelog.map((release, index) => (
              <Card key={release.version} className="overflow-hidden hover:shadow-lg transition-all duration-300 bg-background/90 backdrop-blur-md border-border/60">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant={release.type === "major" ? "default" : release.type === "minor" ? "secondary" : "outline"} className="font-mono">
                          {release.version}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {new Date(release.date).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </span>
                      </div>
                      <CardTitle className="text-xl">{release.title}</CardTitle>
                      <CardDescription className="text-base mt-2">{release.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    {release.changes.map((change, changeIndex) => (
                      <div key={changeIndex} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                        {getChangeIcon(change.type)}
                        <span className="text-sm flex-1">{change.text}</span>
                        <Badge variant={getChangeBadgeVariant(change.type)} className="text-xs">
                          {change.type}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Project Stats */}
          <div className="mt-20 bg-muted/60 rounded-lg p-8 backdrop-blur-md border border-border/50 shadow-lg">
            <h3 className="text-2xl font-bold mb-6 text-center">Project Statistics</h3>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">156</div>
                <p className="text-muted-foreground">Total Releases</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">342</div>
                <p className="text-muted-foreground">Features Added</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">89</div>
                <p className="text-muted-foreground">Bug Fixes</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">15</div>
                <p className="text-muted-foreground">Security Updates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 