import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { User, Target, Lightbulb, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function AboutPage() {
  const techStack = [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "Supabase",
    "PostgreSQL",
    "MongoDB",
    "Azure",
    "AWS",
    "TensorFlow",
    "OpenAI",
    "Tailwind CSS",
    "React Native",
    "Docker",
    "Kubernetes",
    "Git",
    "CI/CD",
  ]

  const values = [
    {
      icon: Target,
      title: "Innovation First",
      description:
        "We stay at the forefront of technology, constantly exploring new tools and methodologies to deliver cutting-edge solutions.",
    },
    {
      icon: User,
      title: "Client-Centric",
      description:
        "Every project is tailored to our clients' unique needs, ensuring solutions that truly add value to their business.",
    },
    {
      icon: Lightbulb,
      title: "Quality Excellence",
      description:
        "We maintain the highest standards in code quality, security, and performance across all our deliverables.",
    },
  ]

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">About SAFR+</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We are a forward-thinking software powerhouse dedicated to building intelligent solutions that drive
            business growth and innovation.
          </p>
        </div>

        {/* Founder Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                SAFR+ was founded by <strong className="text-foreground">Hafizal Johari</strong>, a visionary software
                engineer with a passion for creating technology that makes a difference. With years of experience in the
                industry, Hafizal recognized the need for a software company that could bridge the gap between
                cutting-edge technology and practical business solutions.
              </p>
              <p>
                What started as a vision to build smarter software has evolved into a comprehensive technology partner
                for businesses looking to leverage AI, modern development practices, and seamless system integration.
              </p>
              <p>
                Today, SAFR+ continues to push the boundaries of what's possible in software development, helping
                clients transform their ideas into powerful digital solutions that drive real results.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square relative rounded-lg overflow-hidden bg-muted">
              <Image
                src="/placeholder.svg?height=400&width=400"
                alt="Hafizal Johari - Founder of SAFR+"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-4 rounded-lg">
              <p className="font-semibold">Hafizal Johari</p>
              <p className="text-sm opacity-90">Founder & CEO</p>
            </div>
          </div>
        </div>

        {/* Company Philosophy */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Philosophy</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We believe in building software that not only meets today's needs but anticipates tomorrow's challenges.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Tech Stack</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We work with modern, proven technologies to deliver robust and scalable solutions.
            </p>
          </div>
          <div className="bg-muted/50 rounded-lg p-8">
            <div className="flex flex-wrap gap-3 justify-center">
              {techStack.map((tech, index) => (
                <Badge key={index} variant="secondary" className="text-sm py-2 px-4">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-3xl mx-auto">
            To empower businesses with intelligent software solutions that drive growth, efficiency, and innovation.
            We're committed to building technology that makes a meaningful impact on our clients' success.
          </p>
          <Button size="lg" asChild>
            <Link href="/contact">
              Work With Us <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
