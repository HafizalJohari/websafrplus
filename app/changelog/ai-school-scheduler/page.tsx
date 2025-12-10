"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, GitBranch, Plus, Bug, Zap, Shield, Users, Brain } from "lucide-react"
import Image from "next/image"
import { BackgroundBeams } from "@/components/ui/background-beams"
import Link from "next/link"

export default function AISchoolSchedulerChangelogPage() {
  const changelog = [
    {
      version: "v1.2.0",
      date: "2024-01-14",
      type: "minor",
      title: "AI-Powered Scheduling Enhancements",
      description: "Advanced AI algorithms for optimal schedule generation and conflict resolution.",
      changes: [
        { type: "feature", text: "Enhanced AI algorithm for better schedule optimization" },
        { type: "feature", text: "Added conflict detection and automatic resolution" },
        { type: "feature", text: "Improved teacher availability tracking" },
        { type: "improvement", text: "Reduced schedule generation time by 40%" },
        { type: "fix", text: "Fixed timezone handling in schedule exports" }
      ]
    },
    {
      version: "v1.1.3",
      date: "2024-01-05",
      type: "patch",
      title: "Bug Fixes & Performance Improvements",
      description: "Critical bug fixes and performance optimizations for better reliability.",
      changes: [
        { type: "fix", text: "Fixed schedule export to PDF format" },
        { type: "fix", text: "Resolved classroom allocation conflicts" },
        { type: "improvement", text: "Optimized database queries for faster loading" },
        { type: "fix", text: "Fixed email notification system" }
      ]
    },
    {
      version: "v1.1.0",
      date: "2023-12-20",
      type: "minor",
      title: "Advanced Scheduling Features",
      description: "New features for complex scheduling scenarios and better user experience.",
      changes: [
        { type: "feature", text: "Added support for recurring class schedules" },
        { type: "feature", text: "Implemented drag-and-drop schedule editing" },
        { type: "feature", text: "Added bulk schedule import from Excel/CSV" },
        { type: "feature", text: "Enhanced notification system for schedule changes" },
        { type: "improvement", text: "Improved mobile responsiveness" }
      ]
    },
    {
      version: "v1.0.5",
      date: "2023-12-10",
      type: "patch",
      title: "Security & Stability Updates",
      description: "Security enhancements and stability improvements for production use.",
      changes: [
        { type: "security", text: "Enhanced authentication and authorization" },
        { type: "fix", text: "Fixed data validation issues" },
        { type: "improvement", text: "Added comprehensive error logging" },
        { type: "fix", text: "Resolved session management issues" }
      ]
    },
    {
      version: "v1.0.0",
      date: "2023-11-25",
      type: "major",
      title: "Initial Release",
      description: "First stable release of AI School Scheduler with core scheduling functionality.",
      changes: [
        { type: "feature", text: "AI-powered automatic schedule generation" },
        { type: "feature", text: "Teacher and classroom management" },
        { type: "feature", text: "Student enrollment tracking" },
        { type: "feature", text: "Schedule conflict detection" },
        { type: "feature", text: "Export schedules to multiple formats" },
        { type: "feature", text: "User role management (Admin, Teacher, Student)" },
        { type: "feature", text: "Real-time schedule updates" }
      ]
    }
  ]

  const getTypeColor = (type: string) => {
    switch (type) {
      case "major": return "bg-red-500/10 text-red-500 border-red-500/20"
      case "minor": return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "patch": return "bg-green-500/10 text-green-500 border-green-500/20"
      default: return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const getChangeIcon = (type: string) => {
    switch (type) {
      case "feature": return <Plus className="w-4 h-4 text-green-500" />
      case "fix": return <Bug className="w-4 h-4 text-red-500" />
      case "improvement": return <Zap className="w-4 h-4 text-yellow-500" />
      case "security": return <Shield className="w-4 h-4 text-blue-500" />
      default: return <Plus className="w-4 h-4 text-gray-500" />
    }
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <BackgroundBeams className="absolute inset-0" />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/changelog">
            <Button variant="ghost" className="mb-4 text-white hover:text-gray-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to All Changelogs
            </Button>
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">AI School Scheduler</h1>
              <p className="text-xl text-gray-300">Intelligent scheduling platform for educational institutions</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>Latest: v1.2.0 (Jan 14, 2024)</span>
            </div>
            <div className="flex items-center gap-2">
              <GitBranch className="w-4 h-4" />
              <span>Active Development</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>Educational Institutions</span>
            </div>
          </div>
        </div>

        {/* Changelog */}
        <div className="space-y-6">
          {changelog.map((release, index) => (
            <Card key={index} className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-2xl text-white">{release.version}</CardTitle>
                      <Badge className={getTypeColor(release.type)}>
                        {release.type.toUpperCase()}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-300 text-lg">
                      {release.title}
                    </CardDescription>
                    <p className="text-gray-400 mt-2">{release.description}</p>
                  </div>
                  <div className="text-right text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {release.date}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {release.changes.map((change, changeIndex) => (
                    <div key={changeIndex} className="flex items-start gap-3">
                      {getChangeIcon(change.type)}
                      <span className="text-gray-300">{change.text}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-400">
          <p>For detailed technical documentation and API references, please contact our development team.</p>
        </div>
      </div>
    </div>
  )
} 