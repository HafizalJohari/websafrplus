import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Zap } from "lucide-react"
import Image from "next/image"

export default function ProjectsPage() {
  const projects = [
    {
      title: "AMS - Asset Management System",
      description:
        "A comprehensive asset tracking and management solution designed for enterprises. Features real-time analytics, automated workflows, and advanced reporting capabilities.",
      image: "/placeholder.svg?height=250&width=400",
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
      description:
        "A beautiful and customizable link-in-bio platform that helps creators and businesses showcase their content with analytics and social media integration.",
      image: "/placeholder.svg?height=250&width=400",
      status: "Live",
      category: "SaaS Platform",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      features: ["Customizable themes", "Analytics dashboard", "Social media integration", "QR code generation"],
    },
    {
      title: "Ambition OS - Self-improvement Tool",
      description:
        "A comprehensive personal development platform that helps users set goals, track habits, and achieve their ambitions through gamification and AI-powered insights.",
      image: "/placeholder.svg?height=250&width=400",
      status: "In Development",
      category: "Personal Development",
      technologies: ["React Native", "Firebase", "AI/ML", "Redux"],
      features: ["Goal setting & tracking", "Habit formation tools", "AI-powered insights", "Gamification system"],
    },
    {
      title: "AI School Scheduler",
      description:
        "An intelligent scheduling system that optimizes class timetables using machine learning algorithms, reducing conflicts and maximizing resource utilization.",
      image: "/placeholder.svg?height=250&width=400",
      status: "In Development",
      category: "AI/Education",
      technologies: ["Python", "TensorFlow", "React", "PostgreSQL"],
      features: ["ML-powered optimization", "Conflict resolution", "Resource management", "Real-time updates"],
    },
    {
      title: "LCLV Research - AI Hackathon Project",
      description:
        "An innovative AI research project developed during a hackathon, focusing on natural language processing and computer vision applications for educational content.",
      image: "/placeholder.svg?height=250&width=400",
      status: "Prototype",
      category: "AI Research",
      technologies: ["Python", "OpenAI", "Computer Vision", "NLP"],
      features: [
        "Natural language processing",
        "Computer vision analysis",
        "Educational content generation",
        "Research data visualization",
      ],
    },
  ]

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Our Projects</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our portfolio of innovative software solutions. Each project represents our commitment to excellence
            and cutting-edge technology.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="aspect-video lg:aspect-auto relative">
                  <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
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
  )
}
