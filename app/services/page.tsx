import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Smartphone, Cable, Palette, Zap, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
  const services = [
    {
      icon: Smartphone,
      title: "App Development",
      description: "Custom mobile and web applications built with modern frameworks and technologies.",
      features: [
        "React Native & Flutter mobile apps",
        "Next.js & React web applications",
        "Progressive Web Apps (PWAs)",
        "API development & integration",
        "Database design & optimization",
      ],
    },
    {
      icon: Cable,
      title: "AI Automation",
      description: "Intelligent automation solutions that streamline workflows and enhance productivity.",
      features: [
        "Machine learning model development",
        "Natural language processing",
        "Computer vision solutions",
        "Chatbots & virtual assistants",
        "Predictive analytics",
      ],
    },
    {
      icon: Palette,
      title: "Web & UI/UX Design",
      description: "Beautiful, user-centered designs that create exceptional digital experiences.",
      features: [
        "User interface design",
        "User experience research",
        "Responsive web design",
        "Design system creation",
        "Prototyping & wireframing",
      ],
    },
    {
      icon: Zap,
      title: "System Integration",
      description: "Seamless integration of diverse systems to create unified, efficient workflows.",
      features: [
        "API integration & development",
        "Cloud migration services",
        "Database synchronization",
        "Third-party service integration",
        "Legacy system modernization",
      ],
    },
  ]

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-muted/20">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Our Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We offer comprehensive software solutions tailored to your business needs. From concept to deployment, we're
            your trusted technology partner.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-background to-muted/30">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
                <CardDescription className="text-lg leading-relaxed">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-base text-muted-foreground leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enhanced CTA Section */}
        <div className="text-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg p-8 border-0 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
            Let's discuss how we can help bring your ideas to life with our expertise and cutting-edge technology
            solutions.
          </p>
          <Button size="lg" asChild className="bg-gradient-to-r from-blue-500/90 to-purple-600/90 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105">
            <Link href="/contact">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
