import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Zap } from "lucide-react"
import Image from "next/image"
import { BackgroundBeams } from "@/components/ui/background-beams"

export default function ProjectsPage() {
  const projects = [
    {
      title: "SAFR+ TRIONUS - Enterprise Asset Management",
      description:
        "Enterprise-level asset management platform with advanced analytics, automated workflows, and comprehensive tracking capabilities for large organizations.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-21%20at%2012.11.14%E2%80%AFPM-pwrs41VbilS6vcop6sxXhmobNr129G.png",
      status: "Live",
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
      title: "AI School Scheduler",
      description:
        "An intelligent scheduling system that optimizes class timetables using machine learning algorithms, reducing conflicts and maximizing resource utilization.",
      image: "/placeholder.svg",
      status: "In Development",
      category: "AI/Education",
      technologies: ["Python", "TensorFlow", "React", "PostgreSQL"],
      features: ["ML-powered optimization", "Conflict resolution", "Resource management", "Real-time updates"],
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Beams */}
      <div className="relative h-[40rem] w-full flex flex-col items-center justify-center antialiased overflow-hidden">
        <div className="max-w-2xl mx-auto p-4 relative z-10">
          <h1 className="text-4xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-muted-foreground text-center">
            Our Projects
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-center">
            Explore our portfolio of innovative software solutions. Each project represents our commitment to excellence
            and cutting-edge technology.
          </p>
        </div>
        <BackgroundBeams />
      </div>

      {/* Projects Content */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="aspect-video lg:aspect-auto relative">
                  <Image src={project.image} alt={project.title} fill className="object-cover" />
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
                        <Button size="sm" variant="outline">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View Live
                        </Button>
                        <Button size="sm" variant="outline">
                          <Github className="h-4 w-4 mr-2" />
                          Source Code
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-muted/50 rounded-lg p-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">5+</div>
              <p className="text-muted-foreground">Active Projects</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">2</div>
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
    </div>
  )
}
