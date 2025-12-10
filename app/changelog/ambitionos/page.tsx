"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, GitBranch, Plus, Bug, Zap, Shield, Users, Target } from "lucide-react"
import Image from "next/image"
import { BackgroundBeams } from "@/components/ui/background-beams"
import Link from "next/link"

export default function AmbitionOSChangelogPage() {
  const changelog = [
    {
      version: "v0.6.1",
      date: "2024-01-08",
      type: "patch",
      title: "Productivity Tracking Enhancements",
      description: "Enhanced productivity tracking and goal management features.",
      changes: [
        { type: "feature", text: "Added detailed productivity analytics dashboard" },
        { type: "feature", text: "Implemented habit streak tracking" },
        { type: "improvement", text: "Enhanced goal progress visualization" },
        { type: "fix", text: "Resolved data synchronization issues across devices" },
      ]
    },
    {
      version: "v0.6.0",
      date: "2023-12-28",
      type: "minor",
      title: "AI-Powered Goal Optimization",
      description: "Advanced AI features for goal setting and personal development.",
      changes: [
        { type: "feature", text: "Added AI-powered goal optimization suggestions" },
        { type: "feature", text: "Implemented smart goal prioritization" },
        { type: "feature", text: "Added personalized development roadmaps" },
        { type: "feature", text: "Introduced AI-driven habit recommendations" },
        { type: "improvement", text: "Enhanced AI content generation quality" },
      ]
    },
    {
      version: "v0.5.5",
      date: "2023-12-15",
      type: "patch",
      title: "Mobile App Improvements",
      description: "Enhanced mobile experience and offline functionality.",
      changes: [
        { type: "improvement", text: "Optimized mobile app performance" },
        { type: "feature", text: "Added offline mode for core features" },
        { type: "fix", text: "Resolved notification delivery issues" },
        { type: "improvement", text: "Enhanced mobile UI responsiveness" },
      ]
    },
    {
      version: "v0.5.0",
      date: "2023-12-01",
      type: "minor",
      title: "Structured Reflections & Journaling",
      description: "Advanced reflection and journaling capabilities for personal growth.",
      changes: [
        { type: "feature", text: "Added guided reflection prompts" },
        { type: "feature", text: "Implemented mood and energy tracking" },
        { type: "feature", text: "Added journal entry templates" },
        { type: "feature", text: "Introduced reflection analytics" },
        { type: "improvement", text: "Enhanced journal search and organization" },
      ]
    },
    {
      version: "v0.4.5",
      date: "2023-11-20",
      type: "patch",
      title: "Performance & Security Updates",
      description: "Performance optimizations and security enhancements.",
      changes: [
        { type: "security", text: "Enhanced data encryption and privacy controls" },
        { type: "improvement", text: "Optimized app loading times by 40%" },
        { type: "fix", text: "Resolved data backup and restore issues" },
        { type: "improvement", text: "Enhanced error handling and logging" },
      ]
    },
    {
      version: "v0.4.0",
      date: "2023-11-10",
      type: "minor",
      title: "Daily Inspiration Engine",
      description: "AI-powered daily inspiration and motivation system.",
      changes: [
        { type: "feature", text: "Added AI-generated daily inspiration quotes" },
        { type: "feature", text: "Implemented personalized motivation content" },
        { type: "feature", text: "Added success story sharing platform" },
        { type: "feature", text: "Introduced community challenges" },
        { type: "improvement", text: "Enhanced content personalization algorithms" },
      ]
    },
    {
      version: "v0.3.5",
      date: "2023-10-25",
      type: "patch",
      title: "Goal Framework Enhancements",
      description: "Improved goal setting and tracking framework.",
      changes: [
        { type: "improvement", text: "Enhanced goal clarification framework" },
        { type: "feature", text: "Added goal templates library" },
        { type: "feature", text: "Implemented goal sharing and collaboration" },
        { type: "fix", text: "Resolved goal progress calculation issues" },
      ]
    },
    {
      version: "v0.3.0",
      date: "2023-10-10",
      type: "minor",
      title: "Mobile Application",
      description: "Native mobile applications for iOS and Android platforms.",
      changes: [
        { type: "feature", text: "Released iOS mobile application" },
        { type: "feature", text: "Released Android mobile application" },
        { type: "feature", text: "Added offline synchronization" },
        { type: "feature", text: "Implemented push notifications for reminders" },
        { type: "improvement", text: "Optimized mobile user experience" },
      ]
    },
    {
      version: "v0.2.5",
      date: "2023-09-25",
      type: "patch",
      title: "User Experience Improvements",
      description: "Enhanced user interface and experience features.",
      changes: [
        { type: "improvement", text: "Redesigned dashboard interface" },
        { type: "feature", text: "Added customizable themes" },
        { type: "feature", text: "Implemented keyboard shortcuts" },
        { type: "fix", text: "Resolved UI responsiveness issues" },
      ]
    },
    {
      version: "v0.2.0",
      date: "2023-09-10",
      type: "minor",
      title: "AI Content Generation",
      description: "AI-powered content generation for personal development.",
      changes: [
        { type: "feature", text: "Added AI-generated daily content" },
        { type: "feature", text: "Implemented personalized learning paths" },
        { type: "feature", text: "Added content recommendation engine" },
        { type: "feature", text: "Introduced adaptive difficulty adjustment" },
        { type: "improvement", text: "Enhanced content quality and relevance" },
      ]
    },
    {
      version: "v0.1.5",
      date: "2023-08-25",
      type: "patch",
      title: "Core Features Enhancement",
      description: "Enhanced core functionality and bug fixes.",
      changes: [
        { type: "improvement", text: "Enhanced goal tracking accuracy" },
        { type: "feature", text: "Added data export functionality" },
        { type: "fix", text: "Resolved user authentication issues" },
        { type: "improvement", text: "Enhanced data visualization" },
      ]
    },
    {
      version: "v0.1.0",
      date: "2023-08-10",
      type: "major",
      title: "Initial Release",
      description: "Foundation release with core personal development features.",
      changes: [
        { type: "feature", text: "Basic goal setting and tracking" },
        { type: "feature", text: "User authentication and profiles" },
        { type: "feature", text: "Simple progress visualization" },
        { type: "feature", text: "Basic reflection journaling" },
        { type: "feature", text: "Web-based user interface" },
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
            AmbitionOS
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-center">
            Personal Growth Platform - Complete changelog and version history
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <Badge variant="outline" className="font-mono">v0.6.1</Badge>
            <Badge variant="secondary">In Development</Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Last updated: {new Date("2024-01-08").toLocaleDateString()}
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 mt-4">
            <Button variant="outline" size="sm">
              <Target className="h-4 w-4 mr-2" />
              Coming Soon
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
                <div className="text-3xl font-bold text-primary mb-2">42</div>
                <p className="text-muted-foreground">Total Releases</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">89</div>
                <p className="text-muted-foreground">Features Added</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">34</div>
                <p className="text-muted-foreground">Bug Fixes</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">6</div>
                <p className="text-muted-foreground">Security Updates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 