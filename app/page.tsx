import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Zap, Smartphone, Cable, CheckCircle, Workflow } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { ParallaxSection, ParallaxText, FadeInSection } from "@/components/parallax-section"
import HeroAnimation from "@/components/hero-animation"
import { HeroFadeWrapper } from "@/components/hero-fade-wrapper"
import { ProjectsParallax, ParallaxCard } from "@/components/projects-parallax"
import { CanvasOverlay } from "@/components/canvas-overlay"

export default function HomePage() {
  const featuredProjects = [
    {
      title: "SAFR+ Chart Analyzer - Trading Analysis Tool",
      description:
        "A powerful Chrome extension for analyzing TradingView charts with advanced sentiment analysis, risk assessments, and actionable trading recommendations.",
      image: "/safr+ chart analyzer.png",
      status: "Live",
    },
    {
      title: "SAFR+ TRIONUS - Enterprise Asset Management",
      description:
        "Enterprise-level asset management platform with advanced analytics, automated workflows, and comprehensive tracking capabilities for large organizations.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-21%20at%2012.11.14%E2%80%AFPM-pwrs41VbilS6vcop6sxXhmobNr129G.png",
      status: "In Development",
    },
    {
      title: "KLYXR - Link-in-bio Platform",
      description: "Beautiful, customizable link-in-bio pages with analytics and social media integration.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-21%20at%2012.19.22%E2%80%AFPM-A6eRug7FKlrsOCAc5ShoHT3NpoNBt7.png",
      status: "Live",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section - Full Viewport */}
      <HeroFadeWrapper fadeStart={0.1} fadeEnd={0.7} fadeIntensity={0.3}>
        <section className="relative h-screen px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex items-center overflow-hidden">
          <CanvasOverlay canvasId="home-canvas" className="opacity-60 mix-blend-screen" />
          {/* Three.js Background Animation */}
          <HeroAnimation />

          <div className="max-w-7xl mx-auto text-center relative z-20">
            <FadeInSection delay={0.1} duration={0.8}>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight">
                We build{" "}
                <span className="text-primary">smarter software</span>
                <br />
                <span className="text-secondary-foreground">faster</span>.
              </h1>
            </FadeInSection>

            <FadeInSection delay={0.3} duration={0.8}>
              <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
                SAFR+ is a cutting-edge software powerhouse specializing in{" "}
                <span className="font-semibold text-foreground">AI automation</span>,{" "}
                <span className="font-semibold text-foreground">modern app development</span>, and{" "}
                <span className="font-semibold text-foreground">seamless system integration</span>.
                <br />
                <span className="text-muted-foreground/80">We transform ideas into powerful digital solutions.</span>
              </p>
            </FadeInSection>

            <FadeInSection delay={0.5} duration={0.8}>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center relative z-20">
                <Button
                  size="lg"
                  className="rounded-full px-8 py-4 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-base relative z-20"
                  asChild
                >
                  <Link href="/projects">
                    View Our Work <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 py-4 font-semibold bg-transparent border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-base relative z-20"
                  asChild
                >
                  <Link href="/contact">Get In Touch</Link>
                </Button>
              </div>
            </FadeInSection>
          </div>

          {/* Decorative Elements with Enhanced Parallax */}
          <ParallaxSection speed={0.2} className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl" fadeEffect>
            <div />
          </ParallaxSection>
          <ParallaxSection
            speed={-0.15}
            className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-xl"
            fadeEffect
          >
            <div />
          </ParallaxSection>
          <ParallaxSection
            speed={0.4}
            className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent/10 rounded-full blur-lg"
            fadeEffect
          >
            <div />
          </ParallaxSection>
          <ParallaxSection
            speed={-0.25}
            className="absolute top-1/3 right-1/4 w-12 h-12 bg-primary/5 rounded-full blur-md"
            fadeEffect
          >
            <div />
          </ParallaxSection>
        </section>
      </HeroFadeWrapper>

      {/* Brief Intro */}
      <ParallaxSection speed={0.1}>
        <FadeInSection>
          <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8">
                <ParallaxCard index={0} speed={0.08}>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Cable className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">AI Automation</h3>
                    <p className="text-muted-foreground">
                      Intelligent solutions that automate complex workflows and enhance decision-making processes.
                    </p>
                  </div>
                </ParallaxCard>
                <ParallaxCard index={1} speed={0.08}>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Smartphone className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">App Development</h3>
                    <p className="text-muted-foreground">
                      Modern, scalable applications built with cutting-edge technologies and best practices.
                    </p>
                  </div>
                </ParallaxCard>
                <ParallaxCard index={2} speed={0.08}>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Workflow className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">System Integration</h3>
                    <p className="text-muted-foreground">
                      Seamless integration of diverse systems to create unified, efficient workflows.
                    </p>
                  </div>
                </ParallaxCard>
              </div>
            </div>
          </section>
        </FadeInSection>
      </ParallaxSection>

      {/* Featured Projects */}
      <ProjectsParallax backgroundSpeed={0.2} contentSpeed={0.05} cardSpeed={0.15}>
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover some of our latest work that showcases our expertise in building innovative software solutions.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <ParallaxCard key={index} index={index} speed={0.12}>
                  <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 h-[400px] flex flex-col bg-background/80 backdrop-blur-sm border-border/50 hover:border-border">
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
                    <CardHeader className="flex-1 flex flex-col justify-between">
                      <div>
                        <CardTitle className="text-lg line-clamp-2">{project.title}</CardTitle>
                        <CardDescription className="line-clamp-3 mt-2">{project.description}</CardDescription>
                      </div>
                    </CardHeader>
                  </Card>
                </ParallaxCard>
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
      </ProjectsParallax>

      {/* Our Clients Section */}
      <ParallaxSection speed={0.12}>
        <FadeInSection delay={0.4}>
          <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <ParallaxText speed={0.05}>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold mb-4">Our Clients</h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    We're proud to work with organizations across diverse industries, from government institutions to private
                    enterprises, delivering tailored solutions that drive success.
                  </p>
                </div>
              </ParallaxText>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                {/* Institut Warisan Melaka */}
                <ParallaxCard index={0} speed={0.1}>
                  <div className="group relative overflow-hidden rounded-lg bg-muted hover:shadow-lg transition-all duration-300">
                    <div className="aspect-video relative">
                      <Image
                        src="/inswa.png"
                        alt="Institut Warisan Melaka Website"
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                      <div className="absolute bottom-4 left-4 text-white">
                        <h3 className="font-semibold text-lg">Institut Warisan Melaka</h3>
                        <p className="text-sm opacity-90">Educational Institution</p>
                      </div>
                    </div>
                  </div>
                </ParallaxCard>

                {/* Mode Team */}
                <ParallaxCard index={1} speed={0.1}>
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
                </ParallaxCard>

                {/* Johor Military Forces */}
                <ParallaxCard index={2} speed={0.1}>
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
                </ParallaxCard>
              </div>

              {/* Client Stats */}
              <ParallaxSection speed={0.08}>
                <div className="grid md:grid-cols-4 gap-8 text-center">
                  <ParallaxCard index={0} speed={0.06}>
                    <div>
                      <div className="text-2xl font-bold text-primary mb-2">15+</div>
                      <p className="text-muted-foreground text-sm">Happy Clients</p>
                    </div>
                  </ParallaxCard>
                  <ParallaxCard index={1} speed={0.06}>
                    <div>
                      <div className="text-2xl font-bold text-primary mb-2">3</div>
                      <p className="text-muted-foreground text-sm">Industries Served</p>
                    </div>
                  </ParallaxCard>
                  <ParallaxCard index={2} speed={0.06}>
                    <div>
                      <div className="text-2xl font-bold text-primary mb-2">98%</div>
                      <p className="text-muted-foreground text-sm">Client Retention</p>
                    </div>
                  </ParallaxCard>
                  <ParallaxCard index={3} speed={0.06}>
                    <div>
                      <div className="text-2xl font-bold text-primary mb-2">24/7</div>
                      <p className="text-muted-foreground text-sm">Support Available</p>
                    </div>
                  </ParallaxCard>
                </div>
              </ParallaxSection>
            </div>
          </section>
        </FadeInSection>
      </ParallaxSection>

      {/* Tech Stack Section */}
      <ProjectsParallax backgroundSpeed={0.15} contentSpeed={0.08} cardSpeed={0.1}>
        <FadeInSection delay={0.6}>
          <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
            <div className="max-w-7xl mx-auto">
              <ParallaxText speed={0.05}>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold mb-4">Powered by Modern Technology</h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    We leverage cutting-edge technologies to build scalable, secure, and innovative solutions.
                  </p>
                </div>
              </ParallaxText>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* AI & ML */}
                <ParallaxCard index={0} speed={0.1}>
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
                </ParallaxCard>

                {/* Frontend */}
                <ParallaxCard index={1} speed={0.1}>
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
                </ParallaxCard>

                {/* Backend */}
                <ParallaxCard index={2} speed={0.1}>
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
                </ParallaxCard>

                {/* Cloud */}
                <ParallaxCard index={3} speed={0.1}>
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
                </ParallaxCard>
              </div>

              {/* All Technologies */}
              
            </div>
          </section>
        </FadeInSection>
      </ProjectsParallax>
    </div>
  )
}
