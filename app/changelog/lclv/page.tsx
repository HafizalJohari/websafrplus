"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, GitBranch, Plus, Bug, Zap, Shield, Users, Github } from "lucide-react"
import Image from "next/image"
import { BackgroundBeams } from "@/components/ui/background-beams"
import Link from "next/link"

export default function LCLVChangelogPage() {
  const changelog = [
    {
      version: "v1.3.5",
      date: "2024-01-12",
      type: "patch",
      title: "Performance Optimization & Bug Fixes",
      description: "Performance improvements and critical bug fixes for the computer vision pipeline.",
      changes: [
        { type: "fix", text: "Fixed memory leak in image processing pipeline" },
        { type: "fix", text: "Resolved model loading issues on low-end devices" },
        { type: "improvement", text: "Optimized inference speed by 25%" },
        { type: "improvement", text: "Enhanced error handling for network failures" },
      ]
    },
    {
      version: "v1.3.0",
      date: "2024-01-05",
      type: "minor",
      title: "Advanced Model Integration",
      description: "Integration of advanced AI models and enhanced processing capabilities.",
      changes: [
        { type: "feature", text: "Added support for multiple AI model backends" },
        { type: "feature", text: "Implemented batch processing for multiple images" },
        { type: "feature", text: "Added model performance comparison tools" },
        { type: "improvement", text: "Enhanced model caching system" },
        { type: "improvement", text: "Improved model accuracy by 15%" },
      ]
    },
    {
      version: "v1.2.5",
      date: "2023-12-20",
      type: "patch",
      title: "Security & Stability Updates",
      description: "Security patches and stability improvements.",
      changes: [
        { type: "security", text: "Updated model validation and sanitization" },
        { type: "fix", text: "Resolved race conditions in concurrent processing" },
        { type: "fix", text: "Fixed image format compatibility issues" },
        { type: "improvement", text: "Enhanced logging and debugging tools" },
      ]
    },
    {
      version: "v1.2.0",
      date: "2023-12-10",
      type: "minor",
      title: "Real-time Processing Engine",
      description: "Advanced real-time processing capabilities and streaming support.",
      changes: [
        { type: "feature", text: "Implemented real-time video stream processing" },
        { type: "feature", text: "Added WebRTC integration for live feeds" },
        { type: "feature", text: "Introduced processing queue management" },
        { type: "feature", text: "Added real-time result streaming" },
        { type: "improvement", text: "Optimized processing pipeline efficiency" },
      ]
    },
    {
      version: "v1.1.5",
      date: "2023-11-25",
      type: "patch",
      title: "API Enhancements",
      description: "API improvements and developer experience enhancements.",
      changes: [
        { type: "improvement", text: "Enhanced REST API documentation" },
        { type: "feature", text: "Added GraphQL API support" },
        { type: "feature", text: "Implemented API rate limiting" },
        { type: "fix", text: "Resolved CORS issues in web interface" },
      ]
    },
    {
      version: "v1.1.0",
      date: "2023-11-15",
      type: "minor",
      title: "Educational Content Generation",
      description: "AI-powered educational content generation and research tools.",
      changes: [
        { type: "feature", text: "Added educational content generation from images" },
        { type: "feature", text: "Implemented research data visualization tools" },
        { type: "feature", text: "Added citation and reference management" },
        { type: "feature", text: "Introduced collaborative research features" },
        { type: "improvement", text: "Enhanced content quality assessment" },
      ]
    },
    {
      version: "v1.0.5",
      date: "2023-11-05",
      type: "patch",
      title: "User Interface Improvements",
      description: "Enhanced user interface and user experience.",
      changes: [
        { type: "improvement", text: "Redesigned web interface for better usability" },
        { type: "feature", text: "Added dark mode support" },
        { type: "feature", text: "Implemented responsive design for mobile devices" },
        { type: "fix", text: "Resolved UI rendering issues on different browsers" },
      ]
    },
    {
      version: "v1.0.0",
      date: "2023-10-20",
      type: "major",
      title: "Initial Release",
      description: "Foundation release with core computer vision capabilities.",
      changes: [
        { type: "feature", text: "Basic image analysis and processing" },
        { type: "feature", text: "Moondream AI model integration" },
        { type: "feature", text: "Natural language processing for image queries" },
        { type: "feature", text: "Web-based user interface" },
        { type: "feature", text: "REST API for programmatic access" },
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
            LCLV
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-center">
            Real-time Computer Vision - Complete changelog and version history
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <Badge variant="outline" className="font-mono">v1.3.5</Badge>
            <Badge variant="secondary">Open Source</Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Last updated: {new Date("2024-01-12").toLocaleDateString()}
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 mt-4">
            <Button variant="outline" size="sm">
              <Github className="h-4 w-4 mr-2" />
              View Source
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
                <div className="text-3xl font-bold text-primary mb-2">89</div>
                <p className="text-muted-foreground">Total Releases</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">156</div>
                <p className="text-muted-foreground">Features Added</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">67</div>
                <p className="text-muted-foreground">Bug Fixes</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">8</div>
                <p className="text-muted-foreground">Security Updates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 