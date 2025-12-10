"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, GitBranch, Plus, Bug, Zap, Shield, Users } from "lucide-react"
import Image from "next/image"
import { BackgroundBeams } from "@/components/ui/background-beams"
import Link from "next/link"

export default function SafrTrionusChangelogPage() {
  const changelog = [
    {
      version: "v0.8.2",
      date: "2024-01-15",
      type: "patch",
      title: "Performance Optimization & Bug Fixes",
      description: "Minor improvements and critical bug fixes for production stability.",
      changes: [
        { type: "fix", text: "Fixed asset tracking data synchronization issues" },
        { type: "fix", text: "Resolved dashboard loading performance on large datasets" },
        { type: "improvement", text: "Optimized database queries for better response times" },
        { type: "security", text: "Updated authentication token validation" },
      ]
    },
    {
      version: "v0.8.1",
      date: "2024-01-10",
      type: "patch",
      title: "Security Updates & Minor Fixes",
      description: "Critical security patches and minor bug fixes.",
      changes: [
        { type: "security", text: "Patched SQL injection vulnerability in asset search" },
        { type: "fix", text: "Fixed user permission inheritance bug" },
        { type: "fix", text: "Resolved maintenance schedule notification delays" },
      ]
    },
    {
      version: "v0.8.0",
      date: "2024-01-05",
      type: "minor",
      title: "Advanced Analytics Dashboard",
      description: "Major feature release introducing comprehensive analytics and reporting capabilities.",
      changes: [
        { type: "feature", text: "Added real-time asset performance analytics" },
        { type: "feature", text: "Implemented predictive maintenance algorithms" },
        { type: "feature", text: "Added customizable dashboard widgets" },
        { type: "feature", text: "Introduced automated report generation" },
        { type: "improvement", text: "Enhanced data visualization with interactive charts" },
        { type: "improvement", text: "Optimized bulk asset import functionality" },
      ]
    },
    {
      version: "v0.7.5",
      date: "2023-12-28",
      type: "patch",
      title: "Year-End Stability Release",
      description: "Focused on system stability and performance improvements.",
      changes: [
        { type: "fix", text: "Fixed memory leak in asset tracking service" },
        { type: "improvement", text: "Enhanced error handling and logging" },
        { type: "improvement", text: "Optimized database connection pooling" },
      ]
    },
    {
      version: "v0.7.0",
      date: "2023-12-15",
      type: "minor",
      title: "Multi-Tenant Architecture",
      description: "Enterprise-grade multi-tenant support and enhanced security features.",
      changes: [
        { type: "feature", text: "Implemented multi-tenant data isolation" },
        { type: "feature", text: "Added role-based access control (RBAC)" },
        { type: "feature", text: "Introduced audit logging system" },
        { type: "feature", text: "Added API rate limiting and throttling" },
        { type: "security", text: "Enhanced data encryption at rest" },
        { type: "improvement", text: "Improved user management interface" },
      ]
    },
    {
      version: "v0.6.3",
      date: "2023-12-01",
      type: "patch",
      title: "Bug Fixes & Performance",
      description: "Critical bug fixes and performance optimizations.",
      changes: [
        { type: "fix", text: "Resolved asset location tracking accuracy issues" },
        { type: "fix", text: "Fixed maintenance schedule conflicts" },
        { type: "improvement", text: "Reduced API response times by 40%" },
      ]
    },
    {
      version: "v0.6.0",
      date: "2023-11-20",
      type: "minor",
      title: "Workflow Automation Engine",
      description: "Advanced workflow automation and process management capabilities.",
      changes: [
        { type: "feature", text: "Added visual workflow builder" },
        { type: "feature", text: "Implemented automated approval processes" },
        { type: "feature", text: "Added conditional workflow triggers" },
        { type: "feature", text: "Introduced workflow templates library" },
        { type: "improvement", text: "Enhanced notification system" },
      ]
    },
    {
      version: "v0.5.0",
      date: "2023-11-05",
      type: "minor",
      title: "Mobile Application",
      description: "Native mobile application for field operations and asset management.",
      changes: [
        { type: "feature", text: "Released iOS mobile application" },
        { type: "feature", text: "Released Android mobile application" },
        { type: "feature", text: "Added offline data synchronization" },
        { type: "feature", text: "Implemented barcode/QR code scanning" },
        { type: "feature", text: "Added photo capture for asset documentation" },
      ]
    },
    {
      version: "v0.4.0",
      date: "2023-10-20",
      type: "minor",
      title: "Real-time Asset Tracking",
      description: "GPS and IoT integration for real-time asset location and status monitoring.",
      changes: [
        { type: "feature", text: "Integrated GPS tracking for mobile assets" },
        { type: "feature", text: "Added IoT sensor data integration" },
        { type: "feature", text: "Implemented real-time status monitoring" },
        { type: "feature", text: "Added geofencing capabilities" },
        { type: "improvement", text: "Enhanced map visualization" },
      ]
    },
    {
      version: "v0.3.0",
      date: "2023-10-05",
      type: "minor",
      title: "Maintenance Management",
      description: "Comprehensive maintenance scheduling and tracking system.",
      changes: [
        { type: "feature", text: "Added preventive maintenance scheduling" },
        { type: "feature", text: "Implemented maintenance history tracking" },
        { type: "feature", text: "Added spare parts inventory management" },
        { type: "feature", text: "Introduced maintenance cost tracking" },
      ]
    },
    {
      version: "v0.2.0",
      date: "2023-09-20",
      type: "minor",
      title: "Asset Lifecycle Management",
      description: "Complete asset lifecycle tracking from acquisition to disposal.",
      changes: [
        { type: "feature", text: "Added asset acquisition workflow" },
        { type: "feature", text: "Implemented depreciation calculation" },
        { type: "feature", text: "Added asset transfer and disposal processes" },
        { type: "feature", text: "Introduced asset valuation tracking" },
      ]
    },
    {
      version: "v0.1.0",
      date: "2023-09-05",
      type: "major",
      title: "Initial Release",
      description: "Foundation release with core asset management capabilities.",
      changes: [
        { type: "feature", text: "Basic asset registration and cataloging" },
        { type: "feature", text: "User authentication and authorization" },
        { type: "feature", text: "Simple asset search and filtering" },
        { type: "feature", text: "Basic reporting functionality" },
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
            SAFR+ TRIONUS
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-center">
            Enterprise Asset Management Platform - Complete changelog and version history
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <Badge variant="outline" className="font-mono">v0.8.2</Badge>
            <Badge variant="secondary">In Development</Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Last updated: {new Date("2024-01-15").toLocaleDateString()}
            </div>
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
                <div className="text-3xl font-bold text-primary mb-2">24</div>
                <p className="text-muted-foreground">Total Releases</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">156</div>
                <p className="text-muted-foreground">Features Added</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">89</div>
                <p className="text-muted-foreground">Bug Fixes</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">12</div>
                <p className="text-muted-foreground">Security Updates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 