import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Brain, Zap, Building2, CheckCircle, Database, Cloud, Bot, Sparkles, Globe, Server, Cpu } from "lucide-react"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Hafizal Johari",
      role: "Founder",
      description: "Pushes the vision forward with deep experience in ICT, AI, and product strategy.",
      color: "blue",
      icon: "H",
    },
    {
      name: "Kamal",
      role: "CTO",
      description: "Leads architecture and development — turning ideas into clean, efficient systems.",
      color: "purple",
      icon: "K",
    },
    {
      name: "Afiq",
      role: "CFO",
      description: "Keeps operations sharp and finances future-ready.",
      color: "green",
      icon: "A",
    },
  ]

  const technologies = [
    { name: "Next.js", icon: Globe, color: "text-blue-600" },
    { name: "Supabase", icon: Database, color: "text-green-600" },
    { name: "PostgreSQL", icon: Server, color: "text-purple-600" },
    { name: "Azure", icon: Cloud, color: "text-blue-500" },
    { name: "LangChain", icon: Sparkles, color: "text-orange-600" },
    { name: "OpenAI", icon: Bot, color: "text-green-500" },
    { name: "n8n", icon: Cpu, color: "text-red-600" },
    { name: "Agentic AI Frameworks", icon: Brain, color: "text-indigo-600" }
  ]

  const projects = [
    "Multi-tenant asset management platforms",
    "AI-assisted school scheduling tools", 
    "Internal research apps and custom solutions"
  ]

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">About SAFR+</h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            SAFR+ is a software powerhouse built by a team of best friends who've been coding, building, and dreaming together since high school.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-lg leading-relaxed">
                Founded by Hafizal Johari, with Kamal as CTO and Afiq as CFO — we've been through every tech wave from dial-up to LLMs. What started as a travel tech idea has since evolved into something bigger: building smart, scalable tools for managing real-world assets.
              </p>
              
              <p className="text-lg leading-relaxed">
                We've pivoted from travel management systems to focus fully on asset management platforms — serving private and public sectors with systems that are fast, AI-integrated, and tailor-made.
              </p>
            </div>

            {/* Core Mission */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-blue-600" />
                  Our core mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-medium">
                  Build software that solves real problems, not just looks good on slides.
                </p>
              </CardContent>
            </Card>

            {/* Team Section */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold">Our Leadership</h3>
              <div className="space-y-3">
                <p className="text-lg leading-relaxed">
                  <strong>Kamal, our CTO,</strong> leads architecture and development — turning ideas into clean, efficient systems.
                </p>
                <p className="text-lg leading-relaxed">
                  <strong>Afiq, our CFO,</strong> keeps operations sharp and finances future-ready.
                </p>
                <p className="text-lg leading-relaxed">
                  <strong>And Hafizal, as founder and CEO,</strong> pushes the vision forward with deep experience in ICT, AI, and product strategy.
                </p>
              </div>
            </div>
          </div>

          {/* Team Image */}
          <div className="relative group">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/1x1s.png"
                alt="SAFR+ Team - Hafizal, Kamal, and Afiq"
                width={600}
                height={400}
                className="w-full h-auto object-cover object-center group-hover:scale-105 transition-transform duration-500"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
              Our Team
            </div>
          </div>
        </div>

        {/* Technology & Projects Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* We Work With */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                We work with
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {technologies.map((tech) => {
                  const IconComponent = tech.icon
                  return (
                    <div key={tech.name} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-colors">
                      <IconComponent className={`h-5 w-5 ${tech.color}`} />
                      <span className="text-sm font-medium">{tech.name}</span>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* We've Built */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-green-600" />
                We've built
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {projects.map((project) => (
                  <li key={project} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{project}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

       
      </div>
    </div>
  )
}
