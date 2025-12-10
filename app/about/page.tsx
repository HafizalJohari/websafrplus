import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users, Brain, Zap, Building2, CheckCircle, Database, Cloud, Bot, Sparkles, Globe, Server, Cpu, Award, Target, Rocket } from "lucide-react"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Hafizal Johari",
      role: "Founder & CEO",
      description: "Pushes the vision forward with deep experience in ICT, AI, and product strategy.",
      color: "from-blue-500 to-blue-600",
      icon: "H",
      image: "/hafizal1.png",
      expertise: ["Product Strategy", "AI Integration", "Business Development"]
    },
    {
      name: "Kamal",
      role: "CTO",
      description: "Leads architecture and development — turning ideas into clean, efficient systems.",
      color: "from-purple-500 to-purple-600",
      icon: "K",
      image: "/hafizal2.png",
      expertise: ["System Architecture", "Full-Stack Development", "DevOps"]
    },
    {
      name: "Afiq",
      role: "CFO",
      description: "Keeps operations sharp and finances future-ready.",
      color: "from-green-500 to-green-600",
      icon: "A",
      image: "/hafizal3.png",
      expertise: ["Financial Planning", "Operations", "Strategic Growth"]
    },
  ]

  const technologies = [
    { name: "Next.js", icon: Globe, color: "text-blue-600", bgColor: "bg-blue-50 dark:bg-blue-950/20" },
    { name: "Supabase", icon: Database, color: "text-green-600", bgColor: "bg-green-50 dark:bg-green-950/20" },
    { name: "PostgreSQL", icon: Server, color: "text-purple-600", bgColor: "bg-purple-50 dark:bg-purple-950/20" },
    { name: "Azure", icon: Cloud, color: "text-blue-500", bgColor: "bg-blue-50 dark:bg-blue-950/20" },
    { name: "LangChain", icon: Sparkles, color: "text-orange-600", bgColor: "bg-orange-50 dark:bg-orange-950/20" },
    { name: "OpenAI", icon: Bot, color: "text-green-500", bgColor: "bg-green-50 dark:bg-green-950/20" },
    { name: "n8n", icon: Cpu, color: "text-red-600", bgColor: "bg-red-50 dark:bg-red-950/20" },
    { name: "Agentic AI", icon: Brain, color: "text-indigo-600", bgColor: "bg-indigo-50 dark:bg-indigo-950/20" }
  ]

  const projects = [
    {
      title: "Multi-tenant asset management platforms",
      description: "Scalable solutions for managing diverse asset portfolios",
      icon: Building2
    },
    {
      title: "AI-assisted school scheduling tools", 
      description: "Intelligent scheduling systems for educational institutions",
      icon: Users
    },
    {
      title: "Internal research apps and custom solutions",
      description: "Tailored applications for specific business needs",
      icon: Rocket
    }
  ]

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-muted/20">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="text-center mb-20">
        
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            About SAFR+
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            SAFR+ is a software powerhouse built by a team of best friends who've been coding, building, and dreaming together since high school.
          </p>
        </div>

        {/* Enhanced Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Enhanced Text Content */}
          <div className="space-y-10">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Founded by <span className="font-semibold text-foreground">Hafizal Johari</span>, with <span className="font-semibold text-foreground">Kamal</span> as CTO and <span className="font-semibold text-foreground">Afiq</span> as CFO — we've been through every tech wave from dial-up to LLMs. What started as a travel tech idea has since evolved into something bigger: building smart, scalable tools for managing real-world assets.
              </p>
              
              <p className="text-lg leading-relaxed text-muted-foreground">
                We've pivoted from travel management systems to focus fully on asset management platforms — serving private and public sectors with systems that are fast, AI-integrated, and tailor-made.
              </p>
            </div>

            {/* Enhanced Core Mission */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                    <Target className="h-5 w-5 text-white" />
                  </div>
                  Our core mission
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-lg font-medium text-foreground">
                  Build software that solves real problems, not just looks good on slides.
                </p>
                <div className="pt-3 border-t border-blue-200 dark:border-blue-800">
                  <p className="text-base text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground">And we mean it.</span> We've seen too many pretty apps that break under pressure, or worse, don't get used. At SAFR+, usability, speed, and clarity come first. If it doesn't work in the field, it doesn't belong in our stack.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Team Image */}
          <div className="relative group">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/1x1s.png"
                alt="SAFR+ Team - Hafizal, Kamal, and Afiq"
                width={600}
                height={400}
                className="w-full h-auto object-cover object-center group-hover:scale-105 group-hover:grayscale transition-all duration-700 ease-out"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-xl transform group-hover:scale-105 transition-transform duration-300">
              <Users className="h-4 w-4 inline mr-2" />
              Our Team
            </div>
          </div>
        </div>

        {/* Enhanced Team Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Leadership</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Meet the minds behind SAFR+ - a team that's been building together for years
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={member.name} className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-background to-muted/30">
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    <Avatar className="h-[120px] w-[120px] group-hover:scale-110 transition-transform duration-300">
                      <AvatarImage 
                        src={member.image} 
                        alt={member.name} 
                        className="!aspect-auto object-fill"
                      />
                      <AvatarFallback className={`text-2xl font-bold text-white bg-gradient-to-r ${member.color}`}>
                        {member.icon}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-base font-medium text-primary">
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {member.description}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.expertise.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Enhanced Technology & Projects Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Enhanced We Work With */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-background to-muted/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <div className="p-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                We work with
              </CardTitle>
              <CardDescription className="text-base">
                Cutting-edge technologies that power our solutions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {technologies.map((tech) => {
                  const IconComponent = tech.icon
                  return (
                    <div 
                      key={tech.name} 
                      className={`group flex items-center gap-3 p-4 rounded-xl ${tech.bgColor} hover:scale-105 transition-all duration-300 cursor-pointer border border-transparent hover:border-current/20`}
                    >
                      <div className={`p-2 rounded-lg bg-white/80 dark:bg-black/20 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className={`h-5 w-5 ${tech.color}`} />
                      </div>
                      <span className="text-sm font-semibold group-hover:text-foreground transition-colors">
                        {tech.name}
                      </span>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Enhanced We've Built */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-background to-muted/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg">
                  <Building2 className="h-6 w-6 text-white" />
                </div>
                We've built
              </CardTitle>
              <CardDescription className="text-base">
                Innovative solutions that make a real impact
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {projects.map((project, index) => {
                  const IconComponent = project.icon
                  return (
                    <div key={project.title} className="group flex items-start gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors duration-300">
                      <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                        <IconComponent className="h-5 w-5 text-white" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold group-hover:text-primary transition-colors">
                          {project.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {project.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
