"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Zap, Building2, GraduationCap, Shield, Users, ArrowRight, CheckCircle } from "lucide-react"
import Image from "next/image"
import { ProjectsHero } from "@/components/projects-hero"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"

// Detect mobile device
const isMobileDevice = () => {
  if (typeof window === "undefined") return false
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768
}

// Parallax Container Component
function ParallaxContainer({ 
  children, 
  speed = 0.5, 
  className = "" 
}: { 
  children: React.ReactNode
  speed?: number
  className?: string
}) {
  const [offset, setOffset] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsMobile(isMobileDevice())
  }, [])

  useEffect(() => {
    // On mobile, disable parallax for better performance
    if (isMobile) {
      setOffset(0)
      return
    }

    let rafId: number | null = null
    let lastScrollTime = 0
    const throttleDelay = 0

    const handleScroll = () => {
      const now = Date.now()
      if (now - lastScrollTime < throttleDelay && rafId) {
        return
      }
      lastScrollTime = now

      if (rafId) {
        cancelAnimationFrame(rafId)
      }

      rafId = requestAnimationFrame(() => {
        if (ref.current) {
          const scrolled = window.pageYOffset || window.scrollY || document.documentElement.scrollTop
          const rate = scrolled * -speed
          setOffset(rate)
        }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('touchmove', handleScroll, { passive: true })
    handleScroll() // Initial call
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('touchmove', handleScroll)
      if (rafId) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [speed, isMobile])

  return (
    <div 
      ref={ref}
      className={`transform transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={{ 
        transform: isMobile ? "none" : `translate3d(0, ${offset}px, 0)`,
        willChange: isMobile ? "auto" : "transform",
        transition: isMobile ? "none" : "transform 0.1s ease-out",
      }}
    >
      {children}
    </div>
  )
}

export default function ProjectsPage() {
  const projects = [
    {
      title: "SAFR+ TRIONUS - Enterprise Asset Management",
      description:
        "Enterprise-level asset management platform with advanced analytics, automated workflows, and comprehensive tracking capabilities for large organizations.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-21%20at%2012.11.14%E2%80%AFPM-pwrs41VbilS6vcop6sxXhmobNr129G.png",
      status: "In Development",
      category: "Enterprise Software",
      technologies: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS"],
      features: [
        "Real-time asset tracking",
        "Automated maintenance scheduling",
        "Advanced analytics dashboard",
        "Multi-tenant architecture",
      ],
    },
    {
      title: "Branchly - Link-in-bio Platform",
      description: "Beautiful, customizable link-in-bio pages with analytics and social media integration.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-21%20at%2012.19.22%E2%80%AFPM-A6eRug7FKlrsOCAc5ShoHT3NpoNBt7.png",
      status: "Live",
      category: "SaaS Platform",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      features: ["Customizable themes", "Analytics dashboard", "Social media integration", "QR code generation"],
    },
    {
      title: "LCLV - Real-time Computer Vision",
      description:
        "This project is a real-time computer vision application built with Typescript, Next.js and TailwindCSS that leverages the Moondream AI model for advanced visual analysis.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/404080997-193ff854-8130-4ff2-8751-96447c1b1fe3-zZAt2wMmmklwDMCmhI0K0pmCgXL1Qd.png",
      status: "Open Source",
      category: "AI Research",
      technologies: ["Python", "OpenAI", "Computer Vision", "NLP"],
      features: [
        "Natural language processing",
        "Computer vision analysis",
        "Educational content generation",
        "Research data visualization",
      ],
    },
    {
      title: "AmbitionOS - Personal Growth Platform",
      description:
        "Supercharge your personal growth with AI-powered goal tracking, daily inspiration, and structured reflections. Your daily productivity companion for achieving ambitions.",
      image: "/ambitionOS.png",
      status: "In Development",
      category: "Personal Development",
      technologies: ["Next.js", "React", "TypeScript", "AI/ML"],
      features: ["Goal clarification framework", "AI-generated daily content", "Structured reflections", "Productivity tracking"],
    },
    {
      title: "SAFR+ Chart Analyzer - Trading Analysis Tool",
      description:
        "A powerful Chrome extension for analyzing TradingView charts with advanced sentiment analysis, risk assessments, and actionable trading recommendations. Available on Chrome Web Store with 5.0 rating.",
      image: "/safr+ chart analyzer.png",
      status: "Live",
      category: "Trading Tools",
      technologies: ["Chrome Extension", "JavaScript", "TradingView API", "AI Analysis"],
      features: ["Sentiment analysis", "Risk assessment", "Trading recommendations", "Chart analysis"],
    },
  ]

  const clients = [
    {
      name: "Institut Warisan Melaka",
      industry: "Education",
      description:
        "A prestigious educational institution dedicated to preserving and promoting Malaysian heritage and values through comprehensive academic programs.",
      image: "/inswa.png",
      services: ["Web Development", "Content Management", "Digital Archive"],
      results: ["50% increase in online engagement", "Streamlined content management", "Enhanced user experience"],
      icon: GraduationCap,
    },
    {
      name: "Mode Team",
      industry: "Event Management",
      description:
        "A creative event management company specializing in corporate events, weddings, and large-scale celebrations with a focus on innovative experiences.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-21%20at%2011.45.16%E2%80%AFAM-5tgXPjn0wzLte4LGeLY5jvDoM3TU8k.png",
      services: ["Portfolio Website", "Booking System", "Gallery Management"],
      results: ["40% increase in bookings", "Automated inquiry system", "Professional brand presence"],
      icon: Users,
    },
    {
      name: "Johor Military Forces",
      industry: "Government & Defense",
      description:
        "The official military organization of Johor state, responsible for security, defense operations, and maintaining peace within the region.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-21%20at%2011.43.49%E2%80%AFAM.png-Yo44PnZszhJkP91byZmC3EgYrRjeti.jpeg",
      services: ["Secure Web Platform", "Information System", "Digital Infrastructure"],
      results: ["Enhanced security protocols", "Improved information access", "Streamlined operations"],
      icon: Shield,
    },
  ]

  const industries = [
    {
      name: "Education & Research",
      icon: GraduationCap,
      description: "Academic institutions, research centers, and educational platforms",
      count: "5+ Projects",
    },
    {
      name: "Government & Public Sector",
      icon: Shield,
      description: "Government agencies, military, and public service organizations",
      count: "3+ Projects",
    },
    {
      name: "Events & Entertainment",
      icon: Users,
      description: "Event management, entertainment venues, and hospitality services",
      count: "4+ Projects",
    },
    {
      name: "Corporate & Business",
      icon: Building2,
      description: "Enterprises, startups, and professional service providers",
      count: "8+ Projects",
    },
  ]

  return (
    <div>
      {/* Hero Section with Canvas Animation */}
      <ProjectsHero />

      {/* Projects Content with Parallax Container */}
      <div className="py-12 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          {/* Projects Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Each project represents our commitment to excellence and cutting-edge technology.
            </p>
          </div>

          {/* Projects Grid Container with Parallax */}
          <ParallaxContainer speed={0.3} className="will-change-transform">
            <div className="space-y-8">
              {projects.map((project, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-500 hover:scale-[1.02] bg-background/90 backdrop-blur-md border-border/60 shadow-lg">
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="aspect-video lg:aspect-[4/3] relative overflow-hidden">
                      <Image 
                        src={project.image} 
                        alt={project.title} 
                        fill 
                        className="object-cover transition-transform duration-700 hover:scale-110" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="p-6 lg:p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <Badge variant={project.status === "Live" ? "default" : "secondary"} className="mb-2">
                            {project.status}
                          </Badge>
                          <p className="text-sm text-muted-foreground">{project.category}</p>
                        </div>
                      </div>

                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-2xl">{project.title}</CardTitle>
                        <CardDescription className="text-base">{project.description}</CardDescription>
                      </CardHeader>

                      <CardContent className="p-0">
                        <div className="mb-6">
                          <h4 className="font-semibold mb-3 flex items-center gap-2">
                            <Zap className="h-4 w-4" />
                            Key Features
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {project.features.map((feature, featureIndex) => (
                              <li key={featureIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mb-6">
                          <h4 className="font-semibold mb-3">Technologies</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, techIndex) => (
                              <Badge key={techIndex} variant="outline" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {project.status === "Live" && (
                          <div className="flex gap-3">
                            {project.title.includes("SAFR+ Chart Analyzer") ? (
                              <Button size="sm" variant="outline" asChild>
                                <a href="https://chromewebstore.google.com/detail/pcpaeeopkojiddlodfmiceogaogcmegc?utm_source=item-share-cb" target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-4 w-4 mr-2" />
                                  Chrome Web Store
                                </a>
                              </Button>
                            ) : (
                              <>
                                <Button size="sm" variant="outline">
                                  <ExternalLink className="h-4 w-4 mr-2" />
                                  View Live
                                </Button>
                                <Button size="sm" variant="outline">
                                  <Github className="h-4 w-4 mr-2" />
                                  Source Code
                                </Button>
                              </>
                            )}
                          </div>
                        )}
                      </CardContent>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </ParallaxContainer>

          {/* Stats Section */}
          <div className="mt-6 bg-muted/60 rounded-lg p-8 backdrop-blur-md border border-border/50 shadow-lg">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">5+</div>
                <p className="text-muted-foreground">Active Projects</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">3</div>
                <p className="text-muted-foreground">Live Applications</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <p className="text-muted-foreground">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clients Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-muted/20">
        <div className="max-w-7xl mx-auto">
          {/* Clients Header */}
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Our Clients
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              We're privileged to work with outstanding organizations across various industries, helping them achieve
              their digital transformation goals through innovative software solutions.
            </p>
          </div>

          {/* Featured Clients */}
          <div className="space-y-12 mb-20">
            {clients.map((client, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-background to-muted/30">
                <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}>
                  <div className={`aspect-video lg:aspect-auto relative ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <Image
                      src={client.image || "/placeholder.svg"}
                      alt={`${client.name} Website`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <Badge variant="secondary" className="mb-2">
                          {client.industry}
                        </Badge>
                        <div className="flex items-center gap-2 mb-2">
                          <client.icon className="h-5 w-5 text-primary" />
                          <h3 className="text-2xl font-bold">{client.name}</h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{client.description}</p>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold mb-3">Services Provided</h4>
                      <div className="flex flex-wrap gap-2">
                        {client.services.map((service, serviceIndex) => (
                          <Badge key={serviceIndex} variant="outline" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold mb-3">Key Results</h4>
                      <ul className="space-y-2">
                        {client.results.map((result, resultIndex) => (
                          <li key={resultIndex} className="flex items-start gap-2 text-base text-muted-foreground leading-relaxed">
                            <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Industries We Serve */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Industries We Serve</h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Our expertise spans across multiple industries, allowing us to understand unique challenges and deliver
                tailored solutions.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {industries.map((industry, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-background to-muted/30">
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <industry.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{industry.name}</CardTitle>
                    <Badge variant="secondary" className="w-fit mx-auto">
                      {industry.count}
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">{industry.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Don't just take our word for it. Here's what our clients have to say about working with SAFR+.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="p-6 border-0 bg-gradient-to-br from-background to-muted/30">
                <div className="mb-4">
                  <div className="flex text-yellow-400 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-base text-muted-foreground italic leading-relaxed">
                    "SAFR+ delivered an exceptional website that perfectly captures our institution's heritage while
                    providing modern functionality. Their attention to detail is remarkable."
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">Institut Warisan Melaka</p>
                    <p className="text-sm text-muted-foreground">Educational Institution</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-0 bg-gradient-to-br from-background to-muted/30">
                <div className="mb-4">
                  <div className="flex text-yellow-400 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-base text-muted-foreground italic leading-relaxed">
                    "The booking system and portfolio website have transformed our business. We've seen a significant
                    increase in inquiries and bookings since launch."
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">Mode Team</p>
                    <p className="text-sm text-muted-foreground">Event Management</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-0 bg-gradient-to-br from-background to-muted/30">
                <div className="mb-4">
                  <div className="flex text-yellow-400 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-base text-muted-foreground italic leading-relaxed">
                    "SAFR+ understood our security requirements and delivered a robust platform that meets all our
                    operational needs. Highly professional team."
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">Johor Military Forces</p>
                    <p className="text-sm text-muted-foreground">Government & Defense</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg p-8 border-0 shadow-lg">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Join Our Success Stories?</h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
              Let's discuss how we can help your organization achieve its digital transformation goals with our proven
              expertise and innovative solutions.
            </p>
            <Button size="lg" asChild className="bg-gradient-to-r from-blue-500/90 to-purple-600/90 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105">
              <Link href="/contact">
                Start Your Project <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
