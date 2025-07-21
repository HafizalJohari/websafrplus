import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building2, GraduationCap, Shield, Users, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function ClientsPage() {
  const clients = [
    {
      name: "Institut Dato' Onn",
      industry: "Education",
      description:
        "A prestigious educational institution dedicated to preserving and promoting Malaysian heritage and values through comprehensive academic programs.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-21%20at%2011.45.49%E2%80%AFAM.png-cxKCNnAZaE5i1oBvvSCZg5fEPh80eG.jpeg",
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
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Our Clients</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're privileged to work with outstanding organizations across various industries, helping them achieve
            their digital transformation goals through innovative software solutions.
          </p>
        </div>

        {/* Featured Clients */}
        <div className="space-y-12 mb-20">
          {clients.map((client, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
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

                  <p className="text-muted-foreground mb-6">{client.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Services Provided</h4>
                    <div className="flex flex-wrap gap-2">
                      {client.services.map((service, serviceIndex) => (
                        <Badge key={serviceIndex} variant="outline" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Key Results</h4>
                    <ul className="space-y-2">
                      {client.results.map((result, resultIndex) => (
                        <li key={resultIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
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
            <h2 className="text-3xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our expertise spans across multiple industries, allowing us to understand unique challenges and deliver
              tailored solutions.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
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
                  <CardDescription className="text-sm">{industry.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our clients have to say about working with SAFR+.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <div className="mb-4">
                <div className="flex text-yellow-400 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="text-muted-foreground italic">
                  "SAFR+ delivered an exceptional website that perfectly captures our institution's heritage while
                  providing modern functionality. Their attention to detail is remarkable."
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Institut Dato' Onn</p>
                  <p className="text-sm text-muted-foreground">Educational Institution</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="mb-4">
                <div className="flex text-yellow-400 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="text-muted-foreground italic">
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

            <Card className="p-6">
              <div className="mb-4">
                <div className="flex text-yellow-400 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="text-muted-foreground italic">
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
        <div className="text-center bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Ready to Join Our Success Stories?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Let's discuss how we can help your organization achieve its digital transformation goals with our proven
            expertise and innovative solutions.
          </p>
          <Button size="lg" asChild>
            <Link href="/contact">
              Start Your Project <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
