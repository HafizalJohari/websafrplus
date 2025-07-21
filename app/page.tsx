import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Zap, Brain, Smartphone } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  const featuredProjects = [
    {
      title: "AMS - Asset Management System",
      description:
        "Comprehensive asset tracking and management solution with real-time analytics and automated workflows.",
      image: "/placeholder.svg?height=200&width=300",
      status: "Live",
    },
    {
      title: "Branchly - Link-in-bio Platform",
      description: "Beautiful, customizable link-in-bio pages with analytics and social media integration.",
      image: "/placeholder.svg?height=200&width=300",
      status: "Live",
    },
    {
      title: "AI School Scheduler",
      description: "Intelligent scheduling system that optimizes class timetables using machine learning algorithms.",
      image: "/placeholder.svg?height=200&width=300",
      status: "In Development",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
            We build <span className="text-primary">smarter software</span>,{" "}
            <span className="text-secondary-foreground">faster</span>.
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            SAFR+ is a cutting-edge software powerhouse specializing in AI automation, modern app development, and
            seamless system integration. We transform ideas into powerful digital solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/projects">
                View Our Work <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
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
                <Brain className="h-8 w-8 text-primary" />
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
                <Zap className="h-8 w-8 text-primary" />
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
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover some of our latest work that showcases our expertise in building innovative software solutions.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative">
                  <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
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
                <CardHeader>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild>
              <Link href="/projects">
                View All Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Our Clients Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Clients</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're proud to work with organizations across diverse industries, from government institutions to private
              enterprises, delivering tailored solutions that drive success.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Institut Dato' Onn */}
            <div className="group relative overflow-hidden rounded-lg bg-muted hover:shadow-lg transition-all duration-300">
              <div className="aspect-video relative">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-21%20at%2011.45.49%E2%80%AFAM.png-cxKCNnAZaE5i1oBvvSCZg5fEPh80eG.jpeg"
                  alt="Institut Dato' Onn Website"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold text-lg">Institut Dato' Onn</h3>
                  <p className="text-sm opacity-90">Educational Institution</p>
                </div>
              </div>
            </div>

            {/* Mode Team */}
            <div className="group relative overflow-hidden rounded-lg bg-muted hover:shadow-lg transition-all duration-300">
              <div className="aspect-video relative">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-21%20at%2011.45.16%E2%80%AFAM-5tgXPjn0wzLte4LGeLY5jvDoM3TU8k.png"
                  alt="Mode Team Website"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold text-lg">Mode Team</h3>
                  <p className="text-sm opacity-90">Event Management</p>
                </div>
              </div>
            </div>

            {/* Johor Military Forces */}
            <div className="group relative overflow-hidden rounded-lg bg-muted hover:shadow-lg transition-all duration-300">
              <div className="aspect-video relative">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-21%20at%2011.43.49%E2%80%AFAM.png-Yo44PnZszhJkP91byZmC3EgYrRjeti.jpeg"
                  alt="Johor Military Forces Website"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold text-lg">Johor Military Forces</h3>
                  <p className="text-sm opacity-90">Government & Defense</p>
                </div>
              </div>
            </div>
          </div>

          {/* Client Stats */}
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-primary mb-2">15+</div>
              <p className="text-muted-foreground text-sm">Happy Clients</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary mb-2">3</div>
              <p className="text-muted-foreground text-sm">Industries Served</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary mb-2">98%</div>
              <p className="text-muted-foreground text-sm">Client Retention</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary mb-2">24/7</div>
              <p className="text-muted-foreground text-sm">Support Available</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
