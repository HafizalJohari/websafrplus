"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, GitBranch, Users } from "lucide-react"
import Image from "next/image"
import { BackgroundBeams } from "@/components/ui/background-beams"
import Link from "next/link"

export default function ChangelogPage() {
  const projects = [
    {
      id: "safr-trionus",
      title: "SAFR+ TRIONUS",
      subtitle: "Enterprise Asset Management",
      description: "Enterprise-level asset management platform with advanced analytics, automated workflows, and comprehensive tracking capabilities.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-21%20at%2012.11.14%E2%80%AFPM-pwrs41VbilS6vcop6sxXhmobNr129G.png",
      status: "In Development",
      category: "Enterprise Software",
      latestVersion: "v0.8.2",
      lastUpdated: "2024-01-15",
      totalUpdates: 24,
    },
    {
      id: "branchly",
      title: "Branchly",
      subtitle: "Link-in-bio Platform",
      description: "Beautiful, customizable link-in-bio pages with analytics and social media integration.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-21%20at%2012.19.22%E2%80%AFPM-A6eRug7FKlrsOCAc5ShoHT3NpoNBt7.png",
      status: "Live",
      category: "SaaS Platform",
      latestVersion: "v2.1.0",
      lastUpdated: "2024-01-10",
      totalUpdates: 156,
    },
    {
      id: "lclv",
      title: "LCLV",
      subtitle: "Real-time Computer Vision",
      description: "Real-time computer vision application leveraging Moondream AI model for advanced visual analysis.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/404080997-193ff854-8130-4ff2-8751-96447c1b1fe3-zZAt2wMmmklwDMCmhI0K0pmCgXL1Qd.png",
      status: "Open Source",
      category: "AI Research",
      latestVersion: "v1.3.5",
      lastUpdated: "2024-01-12",
      totalUpdates: 89,
    },
    {
      id: "ambitionos",
      title: "AmbitionOS",
      subtitle: "Personal Growth Platform",
      description: "AI-powered goal tracking, daily inspiration, and structured reflections for personal development.",
      image: "/ambitionOS.png",
      status: "In Development",
      category: "Personal Development",
      latestVersion: "v0.6.1",
      lastUpdated: "2024-01-08",
      totalUpdates: 42,
    },
    {
      id: "ai-school-scheduler",
      title: "AI School Scheduler",
      subtitle: "Intelligent Scheduling System",
      description: "ML-powered scheduling system that optimizes class timetables using machine learning algorithms.",
      image: "/placeholder.svg",
      status: "In Development",
      category: "AI/Education",
      latestVersion: "v0.4.3",
      lastUpdated: "2024-01-05",
      totalUpdates: 31,
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Beams */}
      <div className="relative h-[40rem] w-full flex flex-col items-center justify-center antialiased overflow-hidden">
        <div className="max-w-2xl mx-auto p-4 relative z-10">
          <h1 className="text-4xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-muted-foreground text-center">
            Changelog
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-center">
            Track the evolution of our projects. Stay updated with the latest features, improvements, and bug fixes across all SAFR+ applications.
          </p>
        </div>
        <BackgroundBeams />
      </div>

      {/* Projects Changelog Grid */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.id} className="overflow-hidden hover:shadow-xl transition-all duration-500 hover:scale-[1.02] bg-background/90 backdrop-blur-md border-border/60 shadow-lg">
                <div className="aspect-video relative overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover transition-transform duration-700 hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <Badge variant={project.status === "Live" ? "default" : "secondary"} className="mb-2">
                      {project.status}
                    </Badge>
                    <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                    <p className="text-sm text-gray-200">{project.subtitle}</p>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Latest Version</span>
                      <Badge variant="outline" className="font-mono">{project.latestVersion}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Last Updated</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(project.lastUpdated).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Total Updates</span>
                      <span className="flex items-center gap-1">
                        <GitBranch className="h-3 w-3" />
                        {project.totalUpdates}
                      </span>
                    </div>
                  </div>

                  <Link href={`/changelog/${project.id}`}>
                    <Button className="w-full" variant="outline">
                      View Changelog
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats Section */}
          <div className="mt-20 bg-muted/60 rounded-lg p-8 backdrop-blur-md border border-border/50 shadow-lg">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">5</div>
                <p className="text-muted-foreground">Active Projects</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">342</div>
                <p className="text-muted-foreground">Total Updates</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">2.1.0</div>
                <p className="text-muted-foreground">Latest Version</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <p className="text-muted-foreground">Development</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 