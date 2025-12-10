import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Zap, Smartphone, Cable, CheckCircle, Workflow } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

export default function HomePage() {
  const featuredProjects = [
    {
      title: "SAFR+ TRIONUS - Enterprise Asset Management",
      description:
        "Enterprise-level asset management platform with advanced analytics, automated workflows, and comprehensive tracking capabilities for large organizations.",
      image: "/placeholder.jpg",
      status: "Live",
    },
    {
      title: "Branchly - Link-in-bio Platform",
      description: "Beautiful, customizable link-in-bio pages with analytics and social media integration.",
      image: "/placeholder.jpg",
      status: "Live",
    },
    {
      title: "LCLV - Real-time Computer Vision",
      description:
        "This project is a real-time computer vision application built with Typescript, Next.js and TailwindCSS that leverages the Moondream AI model for advanced visual analysis.",
      image: "/placeholder.jpg",
      status: "Open Source",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight">
            We build{" "}
            <span className="text-primary">smarter software</span>
            <br />
            <span className="text-secondary-foreground">faster</span>.
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
            SAFR+ is a cutting-edge software powerhouse specializing in{" "}
            <span className="font-semibold text-foreground">AI automation</span>,{" "}
            <span className="font-semibold text-foreground">modern app development</span>, and{" "}
            <span className="font-semibold text-foreground">seamless system integration</span>.
            <br />
            <span className="text-muted-foreground/80">We transform ideas into powerful digital solutions.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <Button
              size="lg"
              className="rounded-full px-8 py-4 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-base"
              asChild
            >
              <Link href="/projects">
                View Our Work <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 py-4 font-semibold bg-transparent border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-base"
              asChild
            >
              <Link href="/contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Brief Intro */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Cable className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Automation</h3>
              <p className="text-muted-foreground">
                Intelligent solutions that automate complex workflows and enhance decision-making processes.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">App Development</h3>
              <p className="text-muted-foreground">
                Modern, scalable applications built with cutting-edge technologies and best practices.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Workflow className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">System Integration</h3>
              <p className="text-muted-foreground">
                Seamless integration of diverse systems to create unified, efficient workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover some of our latest work that showcases our expertise in building innovative software solutions.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 h-[400px] flex flex-col bg-background/80 backdrop-blur-sm border-border/50 hover:border-border">
                <div className="aspect-video relative">
                  <Image src={project.image} alt={project.title} fill className="object-cover" />
                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        project.status === "Live"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>
                <CardHeader className="flex-1 flex flex-col justify-between">
                  <div>
                    <CardTitle className="text-lg line-clamp-2">{project.title}</CardTitle>
                    <CardDescription className="line-clamp-3 mt-2">{project.description}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button className="rounded-full" asChild>
              <Link href="/projects">
                View All Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Powered by Modern Technology</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We leverage cutting-edge technologies to build scalable, secure, and innovative solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* AI & ML */}
            <div className="text-center p-6 bg-background rounded-lg border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Cable className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">AI & ML</h3>
              <div className="flex flex-wrap gap-1 justify-center">
                <Badge variant="outline" className="text-xs">
                  OpenAI
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Claude
                </Badge>
                <Badge variant="outline" className="text-xs">
                  LangChain
                </Badge>
              </div>
            </div>

            {/* Frontend */}
            <div className="text-center p-6 bg-background rounded-lg border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Frontend</h3>
              <div className="flex flex-wrap gap-1 justify-center">
                <Badge variant="outline" className="text-xs">
                  Next.js
                </Badge>
                <Badge variant="outline" className="text-xs">
                  React
                </Badge>
                <Badge variant="outline" className="text-xs">
                  TypeScript
                </Badge>
              </div>
            </div>

            {/* Backend */}
            <div className="text-center p-6 bg-background rounded-lg border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Backend</h3>
              <div className="flex flex-wrap gap-1 justify-center">
                <Badge variant="outline" className="text-xs">
                  Supabase
                </Badge>
                <Badge variant="outline" className="text-xs">
                  PostgreSQL
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Node.js
                </Badge>
              </div>
            </div>

            {/* Cloud */}
            <div className="text-center p-6 bg-background rounded-lg border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Cloud</h3>
              <div className="flex flex-wrap gap-1 justify-center">
                <Badge variant="outline" className="text-xs">
                  Azure
                </Badge>
                <Badge variant="outline" className="text-xs">
                  AWS
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Vercel
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
